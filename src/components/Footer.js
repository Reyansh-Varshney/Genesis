const LINKS = [
  { path: '/origin', label: 'Origin' },
  { path: '/evolution', label: 'Evolution' },
  { path: '/cosmos', label: 'Cosmos' },
  { path: '/civilization', label: 'Civilization' },
  { path: '/future', label: 'Future' },
  { path: '/archive', label: 'Archive' },
  { path: '/about', label: 'About' },
];

export function renderFooter(container) {
  container.innerHTML = `
    <footer class="footer">
      <a class="footer-wordmark" href="/" data-link>Genesis</a>
      <nav class="footer-links" aria-label="Footer">
        ${LINKS.map((l) => `<a href="${l.path}" data-link>${l.label}</a>`).join('')}
      </nav>
      <p class="footer-meta">The story is still being written — © 2026 Genesis</p>
    </footer>`;
}