import MobileNavbar from '@/components/MobileNavbar/MobileNavbar';

export const metadata = {
    title: 'Menu',
    robots: {
        index: false,
        follow: true,
    },
};

export default function MobileMenuPage() {
    return <MobileNavbar />;
}
