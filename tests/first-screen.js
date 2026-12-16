// Loads ../index.html in an iframe of ?w=&h= and checks that the hero pitch
// (h1, both buttons, category links) sits inside the first screen and that
// nothing scrolls sideways. Result is written to #out as JSON.
const q = new URLSearchParams(location.search);
const w = +q.get('w') || 375, h = +q.get('h') || 667;
const out = document.getElementById('out');
const frame = document.createElement('iframe');
frame.width = w; frame.height = h; frame.style.border = '0'; frame.style.display = 'block';
frame.src = '../index.html';
frame.onload = async () => {
  const doc = frame.contentDocument;
  await doc.fonts.ready;
  await new Promise((r) => setTimeout(r, 300));
  const problems = [];
  const bottom = (sel) => { const el = doc.querySelector(sel); return el ? el.getBoundingClientRect().bottom : Infinity; };
  for (const sel of ['.hero h1', '.hero-actions .button--solid', '.hero-actions .button--ghost', '.hero-index li:last-child a']) {
    const b = bottom(sel);
    if (b > h) problems.push(`${sel} ends at ${Math.round(b)}px, below the ${h}px fold`);
  }
  const sw = doc.documentElement.scrollWidth;
  if (sw > w) problems.push(`page scrolls sideways: ${sw}px wide in a ${w}px viewport`);
  out.textContent = JSON.stringify({ w, h, ok: problems.length === 0, problems });
};
document.body.prepend(frame);
