/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: WKND Adventures site-wide cleanup.
 *
 * Removes non-authorable site chrome so the import contains only page-level
 * authorable content. EDS auto-populates the header (nav) and footer, so they
 * must be stripped here. All selectors below are taken directly from the
 * captured DOM in migration-work/cleaned.html.
 */
const TransformHook = { beforeTransform: 'beforeTransform', afterTransform: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.beforeTransform) {
    // Skip-to-content link (captured DOM: <a href="#main-content" class="skip-link">) —
    // accessibility shell affordance, not authorable content. Removed before parsing
    // so it never gets pulled into a block cell.
    WebImporter.DOMUtils.remove(element, ['a.skip-link']);
  }

  if (hookName === TransformHook.afterTransform) {
    // Non-authorable global chrome (captured DOM):
    //   <div class="navbar">  -> header / main nav + megamenu (EDS provides header)
    //   <footer class="footer inverse-footer"> -> site footer (EDS provides footer)
    WebImporter.DOMUtils.remove(element, [
      'div.navbar',
      'footer.footer',
    ]);
  }
}
