import About from '@/components/About/About';

export const metadata = {
    title: 'About',
    description: 'About Syed Jiavuddin — Lead Engineer at HCL Tech building React.js and Next.js applications. Tech stack, experience, education and courses.',
    alternates: {
        canonical: '/about',
    },
};

export default function AboutPage() {
    return <About />;
}
