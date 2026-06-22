/* eslint-disable */
/* global WebImporter */
/**
 * Parser for columns-gallery. Base: columns.
 * Source: https://wknd-adventures.com/ (#main-content > section.section.inverse-section:nth-of-type(7) .grid-layout.grid-images)
 * Generated for da project.
 *
 * Library structure (columns): first row = block name; second row defines columns,
 * one cell per visual column. Here the gallery is a grid of images — each image is
 * its own column in a single row.
 * Source structure: .grid-layout.grid-images > img.gallery-img (multiple).
 */
export default function parse(element, { document }) {
  const images = Array.from(element.querySelectorAll(':scope > img.gallery-img, img.gallery-img, :scope > img'));

  if (images.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [];
  // One row with one cell per image (each image becomes a column).
  cells.push(images.map((img) => img));

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-gallery', cells });
  element.replaceWith(block);
}
