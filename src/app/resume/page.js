import Resume from '@/components/Resume/Resume';

export const metadata = {
    title: 'Resume',
    description: 'View or download the resume of Syed Jiavuddin — Lead Engineer specialising in React.js and Next.js.',
    alternates: {
        canonical: '/resume',
    },
};

export default function ResumePage() {
    return <Resume />;
}
