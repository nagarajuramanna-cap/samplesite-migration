/*
 * Ticker Strip Block
 * Renders a horizontally scrolling marquee of short keyword labels separated
 * by dot separators. Each block row contributes one label. The track is
 * duplicated so the animation loops seamlessly.
 */

export default function decorate(block) {
  // collect label text from each authored row
  const labels = [...block.children]
    .map((row) => row.textContent.trim())
    .filter((text) => text.length > 0);

  // build a single sequence of label + separator nodes
  const buildSequence = () => {
    const frag = document.createDocumentFragment();
    labels.forEach((text, i) => {
      const label = document.createElement('span');
      label.className = 'ticker-strip-label';
      label.textContent = text;
      frag.append(label);
      if (i < labels.length - 1) {
        const sep = document.createElement('span');
        sep.className = 'ticker-strip-sep';
        sep.setAttribute('aria-hidden', 'true');
        sep.textContent = '·';
        frag.append(sep);
      }
    });
    return frag;
  };

  const track = document.createElement('div');
  track.className = 'ticker-strip-track';

  // duplicate the sequence twice for a seamless looping marquee
  track.append(buildSequence());
  const dupSep = document.createElement('span');
  dupSep.className = 'ticker-strip-sep';
  dupSep.setAttribute('aria-hidden', 'true');
  dupSep.textContent = '·';
  track.append(dupSep);
  track.append(buildSequence());

  block.textContent = '';
  block.append(track);
}
