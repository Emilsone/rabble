import { onWalletChange } from './wallet-state.js';
import { getFavourites } from './favourites.js';
import { showToast } from './toast.js';

export function initProfile() {
    const profile = document.querySelector('[data-profile]');
    if (!profile) return;

    const loading = profile.querySelector('[data-profile-loading]');
    const loginBox = profile.querySelector('[data-profile-login]');
    const content = profile.querySelector('[data-profile-content]');
    const address = profile.querySelector('[data-profile-address]');
    const etherscan = profile.querySelector('[data-profile-etherscan]');
    const copyButton = profile.querySelector('[data-profile-copy]');
    const emptyMessage = profile.querySelector('[data-profile-empty]');
    const cards = [...profile.querySelectorAll('[data-profile-favourites] [data-slug]')];
    let wallet = {};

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
        loading.hidden = state.status !== 'loading';
        loginBox.hidden = state.status !== 'disconnected';
        content.hidden = state.status !== 'connected';

        address.textContent = state.address ?? 'Creating your wallet…';
        copyButton.disabled = !state.address;
        etherscan.hidden = !state.address;
        if (state.address) etherscan.href = `https://etherscan.io/address/${state.address}`;
    });

    profile.querySelector('[data-profile-login-button]').addEventListener('click', () => wallet.login?.());
    profile.querySelector('[data-profile-logout]').addEventListener('click', () => wallet.logout?.());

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