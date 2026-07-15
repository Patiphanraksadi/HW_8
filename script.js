// Terminal boot-sequence typing effect (homepage signature element)
document.addEventListener('DOMContentLoaded', () => {
  const term = document.querySelector('[data-terminal]');
  if (term) {
    const lines = JSON.parse(term.getAttribute('data-lines'));
    term.textContent = '';
    let li = 0, ci = 0;
    const caret = document.createElement('span');
    caret.className = 'caret';

    function typeNext() {
      if (li >= lines.length) {
        term.appendChild(caret);
        return;
      }
      if (ci === 0) term.appendChild(document.createElement('br'));
      const line = lines[li];
      if (ci < line.length) {
        term.lastChild ? null : null;
        term.append(line[ci]);
        ci++;
        setTimeout(typeNext, 14 + Math.random() * 20);
      } else {
        li++; ci = 0;
        setTimeout(typeNext, 220);
      }
    }
    // remove the leading empty <br> issue by starting clean
    term.textContent = '';
    typeNext();
  }

  // Vending machine "select" micro-interaction on portfolio page
  document.querySelectorAll('.slot [data-view]').forEach(btn => {
    btn.addEventListener('click', () => {
      const slot = btn.closest('.slot');
      slot.style.borderColor = 'var(--accent)';
      setTimeout(() => { slot.style.borderColor = ''; }, 600);
    });
  });
});
