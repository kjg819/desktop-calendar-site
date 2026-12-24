// Light or dark as the device says, until the button is pressed. The choice stays in this browser.
const device = matchMedia('(prefers-color-scheme: dark)');
let chosen;
try { chosen = localStorage.getItem('theme'); } catch {}
const isDark = () => chosen ? chosen === 'dark' : device.matches;
function show() {
  // dark.css and the dark picture of every pair ask the device; answer in its place.
  for (const part of document.querySelectorAll('#dark, source')) part.media = isDark() ? 'all' : 'not all';
  const button = document.querySelector('.theme');
  if (!button) return;
  button.hidden = false;
  button.title = isDark() ? '밝은 화면으로 바꾸기' : '어두운 화면으로 바꾸기';
  button.setAttribute('aria-label', button.title);
}
show(); // At once for the colours, before anything is drawn.
device.addEventListener('change', show);
document.addEventListener('DOMContentLoaded', () => {
  show();
  document.querySelector('.theme')?.addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark';
    // Back to what the device says: follow it again.
    chosen = (next === 'dark') === device.matches ? null : next;
    try { if (chosen) localStorage.setItem('theme', chosen); else localStorage.removeItem('theme'); } catch {}
    show();
  });
});
