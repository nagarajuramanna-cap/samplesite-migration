/* eslint-disable */
/* global WebImporter */
/**
 * Parser for ticker-strip. Base: ticker (custom — no library convention).
 * Source: https://wknd-adventures.com/ (#main-content > div.ticker-strip)
 * Generated for da project.
 *
 * Block contract (from blocks/ticker-strip/ticker-strip.js): the decorate()
 * function reads one label per block row (row.textContent) and regenerates the
 * separators and the duplicated marquee track itself. So the parser must emit
 * a 1-column table with one row per unique label.
 * Source structure: .ticker-strip > .ticker-track with <span> labels separated by
 *   <span class="ticker-sep">. The labels are duplicated in source for the loop;
 *   we keep only the unique label sequence (the block re-duplicates at runtime).
 */
export default function parse(element, { document }) {
  const track = element.querySelector('.ticker-track') || element;

  // Label spans only — exclude the decorative separators.
  const spans = Array.from(track.querySelectorAll(':scope > span:not(.ticker-sep)'));

  // Collect labels, stopping before the duplicated loop sequence.
  const labels = [];
  const seen = new Set();
  for (const span of spans) {
    const text = (span.textContent || '').trim();
    if (!text) continue;
    // The source repeats the same label sequence twice for the marquee loop.
    // Once we re-encounter the first label, the loop has started — stop.
    if (seen.has(text) && labels.length > 0 && text === labels[0]) break;
    labels.push(text);
    seen.add(text);
  }

  if (labels.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [];
  labels.forEach((text) => {
    const p = document.createElement('p');
    p.textContent = text;
    cells.push([p]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'ticker-strip', cells });
  element.replaceWith(block);
}
