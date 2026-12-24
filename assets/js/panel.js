const panel = document.getElementById('panel');

export const isPanelOpen = () => panel.open;
export const closePanel = () => panel.close();

function row({ text, href }) {
  const li = document.createElement('li');
  const line = document.createElement(href ? 'a' : 'p');
  line.textContent = text;
  if (href) line.href = href;
  if (href?.startsWith('http')) {
    line.target = '_blank';
    line.rel = 'noopener';
  }
  li.append(line);
  return li;
}

export function openPanel({ label, entries }) {
  panel.querySelector('h2').textContent = label;
  panel.querySelector('ul').replaceChildren(...entries.map(row));
  panel.showModal();
}

panel.addEventListener('click', e => {
  if (e.target === panel || e.target.closest('button')) panel.close();
});
