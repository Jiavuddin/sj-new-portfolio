'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import routingPaths from '@/utils/constants/routingConstants';

// Unknown URLs send visitors back home (same behaviour as the previous site)
function NotFound() {

    const router = useRouter();

    useEffect(() => {
        router.replace(routingPaths.home);
    }, [router]);

    return (
        <div className='pt-5'>
            <h1 className='h4'>Page not found</h1>
            <p>
                Taking you to the <Link href={routingPaths.home}>home page</Link>…
            </p>
        </div>
    );
}

export default NotFound;
