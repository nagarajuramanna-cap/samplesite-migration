/* eslint-disable */
/* global WebImporter */
/**
 * Parser for cards-steps. Base: cards.
 * Source: https://wknd-adventures.com/ (#main-content > section.section.secondary-section:nth-of-type(6) .editorial-index)
 * Generated for da project.
 *
 * Library structure (cards): each row is a card. With images, row = [image, text].
 * Source has no images — only a step number, heading and description per item.
 * The cards-steps block treats a single-child non-image div as the card body, so
 * each card is a 1-column row whose cell holds: step number, heading, description.
 * Source structure: .editorial-index > .editorial-index-item, each with
 *   .editorial-index-number (the step number) and a <div> containing h3 + p.
 */
export default function parse(element, { document }) {
  const items = element.querySelectorAll(':scope > .editorial-index-item, .editorial-index-item');

  const cells = [];

  items.forEach((item) => {
    const number = item.querySelector('.editorial-index-number');
    const heading = item.querySelector('h1, h2, h3, h4, h5, h6');
    const description = item.querySelector('p');

    if (!heading && !description) return;

    const cardCell = [];

    if (number && number.textContent.trim()) {
      const numEl = document.createElement('p');
      numEl.textContent = number.textContent.trim();
      cardCell.push(numEl);
    }
    if (heading) cardCell.push(heading);
    if (description) cardCell.push(description);

    cells.push([cardCell]);
  });

  // Empty-block guard
  if (cells.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-steps', cells });
  element.replaceWith(block);
}
