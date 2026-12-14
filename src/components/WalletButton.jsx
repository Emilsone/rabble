import { useEffect } from 'react';
import { PrivyProvider, usePrivy } from '@privy-io/react-auth';
import { setWalletState } from '../scripts/wallet-state.js';
import AccountMenu from './AccountMenu.jsx';

function ConnectButton() {
    const { ready, authenticated, user, login, logout } = usePrivy();
    const address = user?.wallet?.address;

    useEffect(() => {
        if (!ready) return;

        setWalletState({
            status: authenticated ? 'connected' : 'disconnected',
            address: address ?? null,
            login,
            logout,
        });
    }, [ready, authenticated, address, login, logout]);

    if (!ready) {
        return (
            <button className="button button--small header__wallet" type="button" disabled>
                Loading…
            </button>
        );
    }

    if (authenticated) {
        return <AccountMenu address={address} />;
    }

    return (
        <button className="button button--small header__wallet" type="button" onClick={login}>
            Connect wallet
        </button>
    );
}

export default function WalletButton() {
    return (
        <PrivyProvider
            appId={import.meta.env.PUBLIC_PRIVY_APP_ID}
            config={{
                loginMethods: ['email', 'google', 'wallet'],
                appearance: { theme: 'dark', accentColor: '#0a6fe7' },
                embeddedWallets: {
                    ethereum: { createOnLogin: 'users-without-wallets' },
                },
            }}
        >
            <ConnectButton />
        </PrivyProvider>
    );
}