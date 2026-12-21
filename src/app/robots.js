import { SITE_URL } from '@/utils/constants/siteConstants';

// Generated once at build time (required for static export)
export const dynamic = 'force-static';

export default function robots() {
    return {
        rules: {
            userAgent: '*',
            allow: '/',
            disallow: '/mobileMenu',
        },
        sitemap: `${SITE_URL}/sitemap.xml`,
    };
}
