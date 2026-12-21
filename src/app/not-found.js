import NotFound from '@/components/NotFound/NotFound';

export const metadata = {
    title: 'Page not found',
    robots: {
        index: false,
        follow: true,
    },
};

// Served as out/404.html; Cloudflare returns it with a 404 status for unknown URLs
export default function NotFoundPage() {
    return <NotFound />;
}
