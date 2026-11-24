import { showToast } from './toast.js';

const shortenAddress = (address) => `${address.slice(0, 6)}…${address.slice(-4)}`;

export function initWallet() {
  const button = document.querySelector('[data-wallet-button]');
  if (!button) return;

  const setConnected = (address) => {
    button.textContent = shortenAddress(address);
    button.classList.add('is-connected');
    button.title = address;
  };

  const setDisconnected = () => {
    button.textContent = 'Connect wallet';
    button.classList.remove('is-connected');
    button.removeAttribute('title');
  };

  button.addEventListener('click', async () => {
    if (!window.ethereum) {
      showToast('No wallet found. Install MetaMask or another Web3 wallet to continue.');
      return;
    }

    if (button.classList.contains('is-connected')) {
      setDisconnected();
      showToast('Wallet disconnected.');
      return;
    }

    button.disabled = true;
    button.textContent = 'Connecting…';

    try {
      const [address] = await window.ethereum.request({ method: 'eth_requestAccounts' });
      setConnected(address);
      showToast('Wallet connected.');
    } catch {
      setDisconnected();
      showToast('Connection request was cancelled.');
    } finally {
      button.disabled = false;
    }
  });

  window.ethereum?.on?.('accountsChanged', (accounts) => {
    if (accounts.length) setConnected(accounts[0]);
    else setDisconnected();
  });
}
