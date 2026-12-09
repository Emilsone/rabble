import { getFavourites } from './favourites.js';

const sorters = {
    'floor-asc': (a, b) => a.dataset.floor - b.dataset.floor,
    'floor-desc': (a, b) => b.dataset.floor - a.dataset.floor,
    'volume-desc': (a, b) => b.dataset.volume - a.dataset.volume,
};

export function initExplore() {
    const grid = document.querySelector('[data-explore-grid]');
    if (!grid) return;

    const search = document.querySelector('[data-explore-search]');
    const sort = document.querySelector('[data-explore-sort]');
    const favouritesOnly = document.querySelector('[data-explore-favourites]');
    const emptyMessage = document.querySelector('[data-explore-empty]');
    const cards = [...grid.querySelectorAll('[data-explore-item]')];

    const update = () => {
        const query = search.value.trim().toLowerCase();
        const favourites = getFavourites();
        const sorter = sorters[sort.value];
        const ordered = sorter ? [...cards].sort(sorter) : cards;
        let visibleCount = 0;

        ordered.forEach((card) => {
            const matchesSearch = card.dataset.name.includes(query);
            const matchesFavourites = !favouritesOnly.checked || favourites.has(card.dataset.slug);
            const isVisible = matchesSearch && matchesFavourites;

            card.hidden = !isVisible;
            if (isVisible) visibleCount += 1;
            grid.append(card);
        });

        emptyMessage.hidden = visibleCount > 0;
    };

    search.addEventListener('input', update);
    sort.addEventListener('change', update);
    favouritesOnly.addEventListener('change', update);
    document.addEventListener('favourites:change', update);
}