/* eslint-disable */
/* global WebImporter */
/**
 * Parser for tabs-activity. Base: tabs.
 * Source: https://wknd-adventures.com/ (#main-content > section.section:nth-of-type(3) .tab-container)
 * Generated for da project.
 *
 * Library structure (tabs): 2 columns. First row = block name. Each subsequent
 * row is one tab: [Tab Label cell, Tab Content cell].
 * Source structure: .tab-container has a .tab-menu with .tab-menu-link buttons
 *   (each with data-tab matching a pane id) and .tab-pane panels (each id=data-tab),
 *   whose content is a grid of .article-card links.
 */
export default function parse(element, { document }) {
  const buttons = Array.from(element.querySelectorAll('.tab-menu .tab-menu-link, .tab-menu-link'));
  const panes = Array.from(element.querySelectorAll('.tab-pane'));

  const cells = [];

  buttons.forEach((button, index) => {
    const label = (button.textContent || '').trim();

    // Match pane by data-tab -> pane id, fall back to positional order.
    const tabId = button.getAttribute('data-tab');
    let pane = tabId ? element.querySelector(`.tab-pane#${tabId}, #${tabId}`) : null;
    if (!pane) pane = panes[index];

    if (!label && !pane) return;

    const labelEl = document.createElement('p');
    labelEl.textContent = label;

    const contentCell = pane || document.createElement('div');

    cells.push([labelEl, contentCell]);
  });

  // Empty-block guard
  if (cells.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'tabs-activity', cells });
  element.replaceWith(block);
}
