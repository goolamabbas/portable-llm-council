document.querySelectorAll('[data-copy]').forEach(button => {
  let reset;
  button.addEventListener('click', async () => {
    const source = document.getElementById(button.dataset.copy);
    if (!source) return;
    const status = button.nextElementSibling;
    clearTimeout(reset);
    try {
      await navigator.clipboard.writeText(source.textContent);
      if (status) status.textContent = 'Copied.';
      reset = setTimeout(() => {
        if (status) status.textContent = '';
      }, 2000);
    } catch {
      const range = document.createRange();
      range.selectNodeContents(source);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      if (status) status.textContent = 'Selected. Press Cmd/Ctrl+C to copy.';
    }
  });
});

function revealFragment() {
  if (!location.hash || location.hash.length < 2) return;
  let id;
  try {
    id = decodeURIComponent(location.hash.slice(1));
  } catch {
    return;
  }
  const target = document.getElementById(id);
  if (!target) return;
  for (let node = target; node; node = node.parentElement) {
    if (node.tagName === 'DETAILS') node.open = true;
  }
}

window.addEventListener('hashchange', revealFragment);
revealFragment();
