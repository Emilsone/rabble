import { trendingByPeriod } from '../data/trending.js';

function renderPeriod(container, period) {
  const items = trendingByPeriod[period];
  if (!items) return;

  container.querySelectorAll('[data-trending-row]').forEach((row) => {
    const item = items[Number(row.dataset.trendingRow)];
    if (!item) return;

    const image = row.querySelector('[data-field="image"]');
    image.src = item.image;
    row.querySelector('[data-field="name"]').textContent = item.name;
    row.querySelector('[data-field="floor"]').textContent = `${item.floor} pol`;
    row.querySelector('[data-field="volume"]').textContent = `${item.volume.toLocaleString('en-US')} ETH`;
  });
}

export function initTrending() {
  const container = document.querySelector('[data-trending]');
  const tabs = document.querySelectorAll('[data-period]');
  if (!container || !tabs.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      if (tab.getAttribute('aria-selected') === 'true') return;

      tabs.forEach((other) => other.setAttribute('aria-selected', String(other === tab)));

      container.classList.add('is-updating');
      setTimeout(() => {
        renderPeriod(container, tab.dataset.period);
        container.classList.remove('is-updating');
      }, 200);
    });
  });
}
