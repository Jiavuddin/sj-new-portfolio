'use client';

import { useState, useRef, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import routingPaths from '@/utils/constants/routingConstants';
import { LOADER_DURATION_MS, STORAGE_KEYS } from '@/utils/constants/siteConstants';
import { changeTheme } from '@/utils/StoreSetup/themeSlice';
import { readSession, writeSession } from '@/utils/storage';
import useMediaQuery from '@/hooks/useMediaQuery';
import Offline from '../Offline/Offline';
import Loader from '../Loader/Loader';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';

// Parses a stored theme value ("true"/"false"), or null when absent/invalid
const parseStoredTheme = (value) => {
    if (value === 'true') return true;
    if (value === 'false') return false;
    return null;
};

function AppShell({ children }) {

    // Access Current Route
    const pathname = usePathname();

    // Access Dispatch
    const dispatch = useDispatch();

    // Access Theme
    const theme = useSelector((state) => state.themeSlice.theme);

    // Handles User is Online (assumed online while prerendering)
    const [isOnline, setIsOnline] = useState(true);

    // Handles Loader
    const [loader, setLoader] = useState(true);

    // Handles Mobile Screens
    const isMobile = useMediaQuery('(max-width: 767px)');

    // Handles Screen
    const scrollContainerRef = useRef(null);

    const isMobileMenu = pathname === routingPaths.mobileNavMenu;

    // Handles the app loader and the user internet availability
    useEffect(() => {

        let loaderTimeout = setTimeout(() => {
            setLoader(false);
        }, LOADER_DURATION_MS);

        const handleOnlineStatus = () => {

            const online = window.navigator.onLine;

            setIsOnline(online);

            clearTimeout(loaderTimeout);

            if (online) {

                setLoader(true);

                loaderTimeout = setTimeout(() => {
                    setLoader(false);
                }, LOADER_DURATION_MS);
            }
            else {
                setLoader(false);
            }
        };

        window.addEventListener('online', handleOnlineStatus);
        window.addEventListener('offline', handleOnlineStatus);

        // The page may have loaded from cache while offline
        const initialCheck = setTimeout(() => {
            if (!window.navigator.onLine) {
                handleOnlineStatus();
            }
        }, 0);

        return () => {
            clearTimeout(loaderTimeout);
            clearTimeout(initialCheck);
            window.removeEventListener('online', handleOnlineStatus);
            window.removeEventListener('offline', handleOnlineStatus);
        };
    }, []);

    // Handles the system theme
    useEffect(() => {

        const lightMode = window.matchMedia('(prefers-color-scheme: light)');

        const storedTheme = parseStoredTheme(readSession(STORAGE_KEYS.theme));

        if (storedTheme === null) {
            writeSession(STORAGE_KEYS.theme, lightMode.matches);
        }

        dispatch(changeTheme(storedTheme ?? lightMode.matches));

        const setTheme = (e) => {
            writeSession(STORAGE_KEYS.theme, e.matches);

            dispatch(changeTheme(e.matches));
        };

        lightMode.addEventListener('change', setTheme);

        return () => {
            lightMode.removeEventListener('change', setTheme);
        };

    }, [dispatch]);

    // Resets Scrollbar on route change
    useEffect(() => {
        scrollContainerRef.current?.scrollTo(0, 0);
    }, [pathname]);

    return (
        <div ref={scrollContainerRef} className={`app ${theme ? '' : 'dark'} ${(!isOnline || isMobileMenu || loader) ? 'mobile-nav-app' : ''}`}>

            {/* Renders User offline Page */}
            {!isOnline ? (
                <Offline onRetry={() => setIsOnline(window.navigator.onLine)} />
            ) : (
                // Renders User Online Page
                <>

                    {/* Renders Loader */}
                    {loader ? (
                        <Loader />
                    ) : (

                        <>

                            {/* Renders Navbar */}
                            {!isMobileMenu && (
                                <Navbar />
                            )}

                            {/* Renders the current page */}
                            <main className='app-main'>
                                {children}
                            </main>

                            {/* Renders Footer */}
                            {(isMobile && !isMobileMenu) && (
                                <Footer cond={false} />
                            )}

                        </>

                    )}

                </>
            )}

        </div>
    );
}

export default AppShell;
