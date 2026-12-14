import { useEffect, useRef, useState } from 'react';
import { showToast } from '../scripts/toast.js';

const shortenAddress = (address) => `${address.slice(0, 6)}…${address.slice(-4)}`;

export default function AccountMenu({ address }) {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef(null);
    const toggleRef = useRef(null);

    useEffect(() => {
        if (!isOpen) return;

        const closeOnOutsideClick = (event) => {
            if (!menuRef.current.contains(event.target)) setIsOpen(false);
        };

        const closeOnEscape = (event) => {
            if (event.key !== 'Escape') return;
            setIsOpen(false);
            toggleRef.current.focus();
        };

        document.addEventListener('click', closeOnOutsideClick);
        document.addEventListener('keydown', closeOnEscape);

        return () => {
            document.removeEventListener('click', closeOnOutsideClick);
            document.removeEventListener('keydown', closeOnEscape);
        };
    }, [isOpen]);

    const closeWhenFocusLeaves = (event) => {
        if (!menuRef.current.contains(event.relatedTarget)) setIsOpen(false);
    };

    const copyAddress = async () => {
        setIsOpen(false);

        try {
            await navigator.clipboard.writeText(address);
            showToast('Wallet address copied.');
        } catch {
            showToast('Could not copy the address. Please copy it from your profile.');
        }
    };

    return (
        <div className="account-menu" ref={menuRef} onBlur={closeWhenFocusLeaves}>
            <button
                className="button button--small header__wallet is-connected account-menu__toggle"
                type="button"
                aria-expanded={isOpen}
                aria-controls="account-menu"
                title={address}
                ref={toggleRef}
                onClick={() => setIsOpen((open) => !open)}
            >
                {address ? shortenAddress(address) : 'Account'}
                <svg className="account-menu__arrow" viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
                    <path d="M2.5 4.5 6 8l3.5-3.5" />
                </svg>
            </button>

            {isOpen && (
                <ul className="account-menu__list" id="account-menu">
                    <li>
                        <a className="account-menu__item" href="/profile">
                            My profile
                        </a>
                    </li>
                    <li>
                        <button className="account-menu__item" type="button" onClick={copyAddress} disabled={!address}>
                            Copy address
                        </button>
                    </li>
                </ul>
            )}
        </div>
    );
}