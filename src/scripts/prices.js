const PRICE_URL = 'https://api.coingecko.com/api/v3/simple/price?ids=ethereum&vs_currencies=usd';

const formatUsd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

export async function initPrices() {
    const prices = document.querySelectorAll('[data-usd]');
    if (!prices.length) return;

    try {
        const response = await fetch(PRICE_URL);
        if (!response.ok) return;

        const data = await response.json();
        const ethInUsd = data.ethereum.usd;

        prices.forEach((price) => {
            price.textContent = `≈ ${formatUsd.format(price.dataset.usd * ethInUsd)}`;
        });
    } catch {
        // If the price service is down, the USD line simply stays hidden.
    }
}