/* eslint-disable */
/* global WebImporter */
/**
 * Parser for columns-feature. Base: columns.
 * Source: https://wknd-adventures.com/ (#main-content > section.section.secondary-section:nth-of-type(2) .featured-article)
 * Generated for da project.
 *
 * Library structure (columns): first row = block name; second row defines the
 * column layout — one cell per visual column. Here the content is visually two
 * columns: an image and a text group (tag, heading, description, CTA).
 * Source structure: .featured-article > .featured-article-image (img) + <div> (text).
 */
export default function parse(element, { document }) {
  const imageWrap = element.querySelector('.featured-article-image');
  const image = imageWrap ? imageWrap.querySelector('img') : element.querySelector('img');

  // Text column: tag, heading, description, CTA.
  const tag = element.querySelector('.tag');
  const heading = element.querySelector('h1, h2, h3, h4, h5, h6');
  const description = element.querySelector('.paragraph-lg, p.utility-text-secondary, .featured-article > div > p:not(.tag)');
  const cta = element.querySelector('.featured-article-footer a, a.button');

  const textCol = [];
  if (tag) textCol.push(tag);
  if (heading) textCol.push(heading);
  if (description && description !== tag) textCol.push(description);
  if (cta) textCol.push(cta);

  if (!image && textCol.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const imageCol = image || '';

  const cells = [];
  cells.push([imageCol, textCol]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-feature', cells });
  element.replaceWith(block);
}
