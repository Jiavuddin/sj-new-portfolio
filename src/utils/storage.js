// Safe wrappers around sessionStorage: it can be unavailable (privacy modes,
// embedded browsers) and must never be touched during prerendering.

export const readSession = (key) => {
    if (typeof window === 'undefined') return null;
    try {
        return window.sessionStorage.getItem(key);
    } catch {
        return null;
    }
};

export const writeSession = (key, value) => {
    if (typeof window === 'undefined') return;
    try {
        window.sessionStorage.setItem(key, String(value));
    } catch {
        // Storage unavailable — preference simply isn't remembered
    }
};
