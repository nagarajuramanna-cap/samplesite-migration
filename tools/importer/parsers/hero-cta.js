/* eslint-disable */
/* global WebImporter */
/**
 * Parser for hero-cta. Base: hero.
 * Source: https://wknd-adventures.com/ (#main-content > section.section.accent-section)
 * Generated for da project.
 *
 * Library structure (hero): 1 column. Row 2 = optional background image.
 * Row 3 = title (heading), subheading, CTA(s).
 * Source structure: section.accent-section > .container with h2, p, and a
 *   .button-group containing CTA links. No background image present here.
 */
export default function parse(element, { document }) {
  const bgImage = element.querySelector('img[class*="background"], img[class*="bg"], .container > img, :scope > img');

  const heading = element.querySelector('h1, h2, h3, h4, h5, h6');
  const subheading = element.querySelector('.paragraph-lg, .container > p, p');
  const ctaLinks = Array.from(element.querySelectorAll('.button-group a, a.button, a[class*="button"]'));

  if (!heading && !subheading && ctaLinks.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [];

  // Row 2: optional background image (only if present).
  if (bgImage) cells.push([bgImage]);

  // Row 3: content — all in one cell (hero is 1-column).
  const contentCell = [];
  if (heading) contentCell.push(heading);
  if (subheading) contentCell.push(subheading);
  contentCell.push(...ctaLinks);
  cells.push([contentCell]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-cta', cells });
  element.replaceWith(block);
}
