'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useSelector, useDispatch } from 'react-redux';
import { motion } from 'motion/react';
import { changeTheme } from '@/utils/StoreSetup/themeSlice';
import routingPaths from '@/utils/constants/routingConstants';
import { STORAGE_KEYS } from '@/utils/constants/siteConstants';
import { writeSession } from '@/utils/storage';
import getTransitions from '@/utils/transitions';
import './Navbar.css';

// Desktop navigation links (the current page's link is hidden)
const navLinks = [
    { href: routingPaths.about, label: 'About' },
    { href: routingPaths.projects, label: 'Projects' },
    { href: routingPaths.resume, label: 'Resume' },
    { href: routingPaths.contact, label: 'Contact' },
];

const Navbar = () => {

    // Access Router
    const router = useRouter();

    // Access Current Route
    const pathname = usePathname();

    // Access Dispatch Function
    const dispatch = useDispatch();

    // Access App Theme
    const theme = useSelector(state => state.themeSlice.theme);

    // On Change Theme Handler
    const onChangeTheme = () => {

        writeSession(STORAGE_KEYS.theme, !theme);

        dispatch(changeTheme(!theme));
    };

    // Handles Mobile Menu Toggle Bar
    const toggleMenu = () => {

        // Remembers the page the menu was opened from (to highlight it)
        writeSession(STORAGE_KEYS.mobileMenuFrom, pathname);

        router.push(routingPaths.mobileNavMenu);
    };

    return (
        <header className="app-navbar">

            {/* Renders Website Logo */}
            <div>
                <Link href={routingPaths.home} className='navbar-logo-link' aria-label='Syed Jiavuddin — Home'>
                    <motion.span className='navbar-logo-h1 d-block' {...getTransitions(1)}>{"< Syed Jiavuddin />"}</motion.span>
                </Link>
            </div>

            <nav className='d-flex justify-content-end align-items-center' aria-label='Main'>

                {/* Renders Navbar Menu On Desktop */}
                <motion.ul className={`navbar-menu-ul ${theme ? '' : 'dark'}`} {...getTransitions(1)}>
                    {navLinks.filter(link => link.href !== pathname).map(link => (
                        <li key={link.href}>
                            <Link href={link.href}>{link.label}</Link>
                        </li>
                    ))}
                </motion.ul>

                <div className='d-flex justify-content-start align-items-center'>

                    {/* Renders Theme Button */}
                    <motion.button
                        type='button'
                        className={`d-flex flex-column justify-content-center align-items-center navbar-theme-btn ${theme ? '' : 'dark'}`}
                        onClick={onChangeTheme}
                        aria-label={theme ? 'Switch to dark theme' : 'Switch to light theme'}
                        {...getTransitions(1)}
                    >
                        {theme ? (
                            <i className='fa-solid fa-moon' aria-hidden='true'></i>
                        ) : (
                            <svg
                                viewBox="0 0 24 24"
                                focusable="false"
                                className="navbar-light-icon"
                                aria-hidden='true'
                            >
                                <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="5"></circle><path d="M12 1v2"></path><path d="M12 21v2"></path><path d="M4.22 4.22l1.42 1.42"></path><path d="M18.36 18.36l1.42 1.42"></path><path d="M1 12h2"></path><path d="M21 12h2"></path><path d="M4.22 19.78l1.42-1.42"></path><path d="M18.36 5.64l1.42-1.42"></path></g>
                            </svg>
                        )}
                    </motion.button>

                    {/* Renders Hamburger Menu */}
                    <button type='button' className='navbar-hamburger-btn' onClick={toggleMenu} aria-label='Open menu'>
                        <motion.svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="navbar-hamburger-menu"
                            viewBox="0 0 24 24"
                            aria-hidden='true'
                            {...getTransitions(1)}
                        >
                            <g fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2">
                                <path d="M2 12h20M2 6h20M2 18h20" />
                            </g>
                        </motion.svg>
                    </button>

                </div>

            </nav>

        </header>
    );
};

export default Navbar;
