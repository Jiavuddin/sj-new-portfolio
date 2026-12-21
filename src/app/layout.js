import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import '@/styles/index.css';
import '@/styles/App.css';
import StoreProvider from '@/utils/StoreSetup/StoreProvider';
import AppShell from '@/components/AppShell/AppShell';
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/utils/constants/siteConstants';

export const metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: `${SITE_NAME} — Lead Engineer (React.js & Next.js)`,
        template: `%s | ${SITE_NAME}`,
    },
    description: SITE_DESCRIPTION,
    applicationName: SITE_NAME,
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    alternates: {
        canonical: '/',
    },
    openGraph: {
        type: 'website',
        url: SITE_URL,
        siteName: SITE_NAME,
        title: `${SITE_NAME} — Lead Engineer (React.js & Next.js)`,
        description: SITE_DESCRIPTION,
        images: [{ url: '/logo512.png', width: 512, height: 512, alt: SITE_NAME }],
        locale: 'en_IN',
    },
    twitter: {
        card: 'summary',
        title: `${SITE_NAME} — Lead Engineer (React.js & Next.js)`,
        description: SITE_DESCRIPTION,
        images: ['/logo512.png'],
    },
    icons: {
        icon: '/favicon.ico',
        apple: '/logo192.png',
    },
    formatDetection: {
        email: false,
        telephone: false,
    },
};

export const viewport = {
    width: 'device-width',
    initialScale: 1,
    themeColor: [
        { media: '(prefers-color-scheme: light)', color: '#ffffff' },
        { media: '(prefers-color-scheme: dark)', color: '#1f1f1f' },
    ],
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>
                <StoreProvider>
                    <AppShell>
                        {children}
                    </AppShell>
                </StoreProvider>
            </body>
        </html>
    );
}
