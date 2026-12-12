const listeners = new Set();

let walletState = {
    status: 'loading',
    address: null,
    login: null,
    logout: null,
};

export function setWalletState(changes) {
    walletState = { ...walletState, ...changes };
    listeners.forEach((listener) => listener(walletState));
}

export function onWalletChange(listener) {
    listeners.add(listener);
    listener(walletState);
}