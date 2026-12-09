const STORAGE_KEY = 'rabble:favourites';

export function getFavourites() {
    try {
        return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? []);
    } catch {
        return new Set();
    }
}

function saveFavourites(favourites) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify([...favourites]));
    } catch {
        // Storage can be unavailable (private mode); favourites then last for this visit only.
    }
}

function updateButton(button, isFavourite) {
    button.setAttribute('aria-pressed', String(isFavourite));
}

export function initFavourites() {
    const buttons = document.querySelectorAll('[data-favourite]');
    if (!buttons.length) return;

    const favourites = getFavourites();
    buttons.forEach((button) => updateButton(button, favourites.has(button.dataset.favourite)));

    buttons.forEach((button) => {
        button.addEventListener('click', () => {
            const slug = button.dataset.favourite;
            const isFavourite = !favourites.has(slug);

            if (isFavourite) favourites.add(slug);
            else favourites.delete(slug);

            saveFavourites(favourites);
            document
                .querySelectorAll(`[data-favourite="${slug}"]`)
                .forEach((match) => updateButton(match, isFavourite));
            document.dispatchEvent(new CustomEvent('favourites:change'));
        });
    });
}