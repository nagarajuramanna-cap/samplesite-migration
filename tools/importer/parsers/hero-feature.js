/* eslint-disable */
/* global WebImporter */
/**
 * Parser for hero-feature. Base: hero.
 * Source: https://wknd-adventures.com/ (#main-content > section.hero-section.hero-section--full)
 * Generated for da project.
 *
 * Library structure (hero): 1 column. Row 2 = optional background image.
 * Row 3 = title (heading), subheading, CTA(s).
 * Source structure: section.hero-section > .hero-bg (img) + .hero-content with
 *   .tag, h1, lead paragraph, and a .button-group of CTA links.
 */
export default function parse(element, { document }) {
  const bgImage = element.querySelector('.hero-bg img, img[class*="bg"], img[fetchpriority="high"]');

  const tag = element.querySelector('.hero-content .tag, .tag');
  const heading = element.querySelector('.hero-content h1, .hero-content h2, h1, h2, h3');
  const subheading = element.querySelector('.hero-lead, .hero-content .paragraph-xl, .hero-content p:not(.tag)');
  const ctaLinks = Array.from(element.querySelectorAll('.button-group a, .hero-content a[class*="button"]'));

  if (!heading && !subheading && ctaLinks.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [];

  // Row 2: optional background image.
  if (bgImage) cells.push([bgImage]);

  // Row 3: content — all in one cell (hero is 1-column).
  const contentCell = [];
  if (tag) contentCell.push(tag);
  if (heading) contentCell.push(heading);
  if (subheading) contentCell.push(subheading);
  contentCell.push(...ctaLinks);
  cells.push([contentCell]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-feature', cells });
  element.replaceWith(block);
}
