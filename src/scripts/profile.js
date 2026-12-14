import { onWalletChange } from './wallet-state.js';
import { getFavourites } from './favourites.js';
import { showToast, queueToast } from './toast.js';

export function initProfile() {
    const profile = document.querySelector('[data-profile]');
    if (!profile) return;

    const loading = profile.querySelector('[data-profile-loading]');
    const loginBox = profile.querySelector('[data-profile-login]');
    const content = profile.querySelector('[data-profile-content]');
    const address = profile.querySelector('[data-profile-address]');
    const etherscan = profile.querySelector('[data-profile-etherscan]');
    const copyButton = profile.querySelector('[data-profile-copy]');
    const logoutButton = profile.querySelector('[data-profile-logout]');
    const emptyMessage = profile.querySelector('[data-profile-empty]');
    const cards = [...profile.querySelectorAll('[data-profile-favourites] [data-slug]')];
    let wallet = {};
    let isLoggingOut = false;

    const showFavourites = () => {
        const favourites = getFavourites();
        let favouriteCount = 0;

        cards.forEach((card) => {
            const isFavourite = favourites.has(card.dataset.slug);
            card.hidden = !isFavourite;
            if (isFavourite) favouriteCount += 1;
        });

        emptyMessage.hidden = favouriteCount > 0;
    };

    onWalletChange((state) => {
        wallet = state;
        if (isLoggingOut) return;

        loading.hidden = state.status !== 'loading';
        loginBox.hidden = state.status !== 'disconnected';
        content.hidden = state.status !== 'connected';

        address.textContent = state.address ?? 'Creating your wallet…';
        copyButton.disabled = !state.address;
        etherscan.hidden = !state.address;
        if (state.address) etherscan.href = `https://etherscan.io/address/${state.address}`;
    });

    profile.querySelector('[data-profile-login-button]').addEventListener('click', () => wallet.login?.());

    logoutButton.addEventListener('click', async () => {
        isLoggingOut = true;
        logoutButton.disabled = true;
        logoutButton.textContent = 'Logging out…';

        try {
            await wallet.logout();
            queueToast("You've been logged out.");
            window.location.assign('/');
        } catch {
            isLoggingOut = false;
            logoutButton.disabled = false;
            logoutButton.textContent = 'Log out';
            showToast('Could not log out. Please try again.');
        }
    });

    copyButton.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(wallet.address);
            showToast('Wallet address copied.');
        } catch {
            showToast('Could not copy the address. Please copy it manually.');
        }
    });

    showFavourites();
    document.addEventListener('favourites:change', showFavourites);
}