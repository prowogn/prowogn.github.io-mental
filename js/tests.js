function normalizeSearch(value) {
  return value.toLowerCase().replaceAll('ё', 'е').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

document.querySelectorAll('[data-catalog]').forEach(catalog => {
  const tools = catalog.querySelector('.catalog-tools');
  const filters = tools.querySelectorAll('[data-filter]');
  const search = tools.querySelector('input[type="search"]');
  const count = tools.querySelector('.catalog-count');
  const empty = catalog.querySelector('.catalog-empty');
  const cards = Array.from(catalog.querySelectorAll('.card'), card => ({
    element: card,
    topics: card.dataset.topics.split(' '),
    text: normalizeSearch(Array.from(card.querySelectorAll('h3, .card-label, .desc, .meta'), part => part.textContent).join(' ')),
  }));
  let filter = 'all';

  function updateCatalog() {
    const query = normalizeSearch(search?.value ?? '');
    const words = query ? query.split(' ') : [];
    let visible = 0;
    cards.forEach(({ element, topics, text }) => {
      const matches = (filter === 'all' || topics.includes(filter)) &&
        words.every(word => text.includes(word));
      element.hidden = !matches;
      if (matches) visible++;
    });
    count.textContent = `Показано ${visible} из ${cards.length}`;
    if (empty) empty.hidden = visible > 0;
  }

  function refreshResults() {
    if (search && catalog.getBoundingClientRect().top < tools.getBoundingClientRect().top - 1) {
      catalog.scrollIntoView({ block: 'start' });
    }
    updateCatalog();
  }

  function selectFilter(value) {
    filter = value;
    filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === filter)));
    refreshResults();
  }

  filters.forEach(button => button.addEventListener('click', () => selectFilter(button.dataset.filter)));
  search?.addEventListener('input', refreshResults);
  empty?.querySelector('[data-reset]').addEventListener('click', () => {
    search.value = '';
    selectFilter('all');
    search.focus();
  });

  tools.hidden = false;
  updateCatalog();
});
