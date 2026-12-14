import { onWalletChange } from './wallet-state.js';
import { showToast } from './toast.js';

const STORAGE_PREFIX = 'rabble:favourites:';

let wallet = { status: 'loading', address: null, login: null };

const storageKey = (address) => `${STORAGE_PREFIX}${address.toLowerCase()}`;

export function getFavourites() {
    if (!wallet.address) return new Set();

    try {
        return new Set(JSON.parse(localStorage.getItem(storageKey(wallet.address))) ?? []);
    } catch {
        return new Set();
    }
}

function saveFavourites(favourites) {
    try {
        localStorage.setItem(storageKey(wallet.address), JSON.stringify([...favourites]));
    } catch {
        // Storage can be unavailable (private mode); favourites then last for this visit only.
    }
}

function updateButtons(buttons) {
    const favourites = getFavourites();
    buttons.forEach((button) => {
        button.setAttribute('aria-pressed', String(favourites.has(button.dataset.favourite)));
    });
}

function announceChange() {
    document.dispatchEvent(new CustomEvent('favourites:change'));
}

function askToLogIn() {
    if (wallet.status === 'connected') {
        showToast('Your wallet is still being set up. Try again in a moment.');
    } else if (wallet.login) {
        wallet.login();
    } else {
        showToast('Connect your wallet to save favourites.');
    }
}

export function initFavourites() {
    const buttons = document.querySelectorAll('[data-favourite]');

    onWalletChange((state) => {
        wallet = state;
        updateButtons(buttons);
        announceChange();
    });

    buttons.forEach((button) => {
        button.addEventListener('click', () => {
            if (!wallet.address) {
                askToLogIn();
                return;
            }

            const favourites = getFavourites();
            const slug = button.dataset.favourite;

            if (favourites.has(slug)) favourites.delete(slug);
            else favourites.add(slug);

            saveFavourites(favourites);
            updateButtons(buttons);
            announceChange();
        });
    });
}