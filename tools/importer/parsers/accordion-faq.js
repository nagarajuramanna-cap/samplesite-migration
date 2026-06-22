/* eslint-disable */
/* global WebImporter */
/**
 * Parser for accordion-faq. Base: accordion.
 * Source: https://wknd-adventures.com/ (#main-content > section.section:nth-of-type(5) .faq-list)
 * Generated for da project.
 *
 * Library structure (accordion): 2-column table. First row = block name.
 * Each subsequent row is an accordion item: [Title cell, Content cell].
 * Source structure: .faq-list > .faq-item, each with
 *   .faq-question (button) > span (the title text) and .faq-answer (the body).
 */
export default function parse(element, { document }) {
  const items = element.querySelectorAll(':scope > .faq-item, .faq-item');

  const cells = [];

  items.forEach((item) => {
    // Title: text of the question button (ignore the decorative icon span).
    const question = item.querySelector('.faq-question span:not(.faq-icon), .faq-question');
    // Content: the answer body.
    const answer = item.querySelector('.faq-answer');

    if (!question && !answer) return;

    const titleText = (question ? question.textContent : '').trim();
    const titleEl = document.createElement('p');
    titleEl.textContent = titleText;

    const contentEl = answer || document.createElement('div');

    cells.push([titleEl, contentEl]);
  });

  // Empty-block guard
  if (cells.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'accordion-faq', cells });
  element.replaceWith(block);
}
