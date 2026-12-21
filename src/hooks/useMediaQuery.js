'use client';

import { useCallback, useSyncExternalStore } from 'react';

// Subscribes to a CSS media query. `serverValue` is used while prerendering,
// where `window` does not exist.
function useMediaQuery(query, serverValue = false) {

    const subscribe = useCallback((onChange) => {
        const mediaQuery = window.matchMedia(query);
        mediaQuery.addEventListener('change', onChange);
        return () => mediaQuery.removeEventListener('change', onChange);
    }, [query]);

    const getSnapshot = () => window.matchMedia(query).matches;

    const getServerSnapshot = () => serverValue;

    return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export default useMediaQuery;
