import { SITE_DESCRIPTION, SITE_NAME } from '@/utils/constants/siteConstants';

// Generated once at build time (required for static export)
export const dynamic = 'force-static';

export default function manifest() {
    return {
        name: `${SITE_NAME} — Portfolio`,
        short_name: SITE_NAME,
        description: SITE_DESCRIPTION,
        start_url: '/',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#1f1f1f',
        icons: [
            { src: '/favicon.ico', sizes: '64x64 32x32 24x24 16x16', type: 'image/x-icon' },
            { src: '/logo192.png', sizes: '192x192', type: 'image/png' },
            { src: '/logo512.png', sizes: '512x512', type: 'image/png' },
        ],
    };
}
