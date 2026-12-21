import Contact from '@/components/Contact/Contact';

export const metadata = {
    title: 'Contact',
    description: 'Get in touch with Syed Jiavuddin for frontend engineering roles and collaborations.',
    alternates: {
        canonical: '/contact',
    },
};

export default function ContactPage() {
    return <Contact />;
}
