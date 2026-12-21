'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import { motion } from 'motion/react';
import routingPaths from '@/utils/constants/routingConstants';
import { STORAGE_KEYS } from '@/utils/constants/siteConstants';
import { readSession } from '@/utils/storage';
import getTransitions from '@/utils/transitions';
import './MobileNavbar.css';

// Mobile navigation links, in display order with their animation delays
const menuLinks = [
    { href: routingPaths.home, label: 'Home', delay: 1.3 },
    { href: routingPaths.about, label: 'About', delay: 1.6 },
    { href: routingPaths.projects, label: 'Projects', delay: 1.9 },
    { href: routingPaths.resume, label: 'Resume', delay: 2.2 },
    { href: routingPaths.contact, label: 'Contact', delay: 2.5 },
];

function MobileNavbar() {

    // Access Router
    const router = useRouter();

    // Access App Theme
    const theme = useSelector(state => state.themeSlice.theme);

    // Page the menu was opened from (highlighted in the list)
    const [openedFrom] = useState(() => readSession(STORAGE_KEYS.mobileMenuFrom));

    // Menu Close Handler
    const onCloseMenu = () => {
        setTimeout(() => {
            // Opened directly (no history to return to) → go home
            if (window.history.length > 1) {
                router.back();
            } else {
                router.push(routingPaths.home);
            }
        }, 300);
    };

    return (
        <div className="mobile-nav">

            {/* Renders Close Icon */}
            <div className='d-flex justify-content-end align-items-center mobile-nav-btn-div'>
                <motion.button type='button' className="toggle-btn" onClick={onCloseMenu} aria-label='Close menu' {...getTransitions(1)}>
                    <i className="fa-solid fa-xmark fa-lg" aria-hidden='true'></i>
                </motion.button>
            </div>

            {/* Renders Mobile Navigation Menu Items */}
            <nav aria-label='Mobile'>
                <ul className={`d-flex flex-column justify-content-center align-items-center mobile-nav-ul ${theme ? '' : 'dark'}`}>
                    {menuLinks.map(link => (
                        <motion.li
                            key={link.href}
                            className={openedFrom === link.href ? 'active' : ''}
                            {...getTransitions(link.delay)}
                        >
                            <Link href={link.href}>{link.label}</Link>
                        </motion.li>
                    ))}
                </ul>
            </nav>

        </div>
    );
}

export default MobileNavbar;
