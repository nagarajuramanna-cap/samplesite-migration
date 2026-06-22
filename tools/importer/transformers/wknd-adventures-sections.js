/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: WKND Adventures section breaks + section metadata.
 *
 * The homepage template defines 9 sections. EDS pages express sections as
 * <hr> separators plus optional "Section Metadata" blocks (for section styles).
 * This transformer reads the sections from payload.template.sections and, for
 * each section element found via its template selector:
 *   - inserts a Section Metadata block (style cell) when section.style is set
 *   - inserts an <hr> before the section (for every section except the first)
 *
 * Processing runs in reverse order so that inserting nodes does not shift the
 * positions of sections not yet processed. All selectors come from the template
 * (page-templates.json), which were themselves derived from the captured DOM.
 */
const TransformHook = { beforeTransform: 'beforeTransform', afterTransform: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.afterTransform) {
    const sections = (payload && payload.template && payload.template.sections) || [];
    if (sections.length < 2) return;

    const doc = element.ownerDocument;

    // Reverse order so earlier insertions don't displace later section elements.
    for (let i = sections.length - 1; i >= 0; i -= 1) {
      const section = sections[i];
      if (!section || !section.selector) continue;

      const sectionEl = element.querySelector(section.selector);
      if (!sectionEl) continue;

      // Section Metadata block — only when the section carries a style.
      if (section.style) {
        const metadataBlock = WebImporter.Blocks.createBlock(doc, {
          name: 'Section Metadata',
          cells: { style: section.style },
        });
        sectionEl.after(metadataBlock);
      }

      // Section break before every section except the first.
      if (i > 0) {
        sectionEl.before(doc.createElement('hr'));
      }
    }
  }
}
