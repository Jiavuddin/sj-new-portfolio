'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSelector } from 'react-redux';
import { motion } from 'motion/react';
import getTransitions from '@/utils/transitions';
import routingPaths from '@/utils/constants/routingConstants';
import './Routing.css';

// Next page and message for each page ("Explore More" flow through the site)
const getNextRoute = (pathname) => {
    switch (pathname) {
        case routingPaths.home:
            return { href: routingPaths.about, msg: 'Explore More About Me' };
        case routingPaths.about:
            return { href: routingPaths.projects, msg: 'Checkout My Projects' };
        case routingPaths.projects:
            return { href: routingPaths.resume, msg: 'Discover My Resume' };
        case routingPaths.resume:
            return { href: routingPaths.contact, msg: 'Get in Touch!' };
        case routingPaths.contact:
            return { href: routingPaths.home, msg: 'Go Back Home' };
        default:
            return { href: routingPaths.projects, msg: 'Back To Projects' };
    }
};

const MotionLink = motion.create(Link);

function Routing() {

    // Access Current Route
    const pathname = usePathname();

    // Access theme from store
    const theme = useSelector((state) => state.themeSlice.theme);

    const nextRoute = getNextRoute(pathname);

    return (
        <div>

            <MotionLink href={nextRoute.href} className="routing-p routing-link d-block mt-3 mb-5" {...getTransitions(1.9)}>

                {nextRoute.msg}

                {/* Renders Arrow Icon */}
                <svg className={`arrow-svg ${theme ? "" : "arrow-svg-dark"}`} width="24" height="24" xmlns="http://www.w3.org/2000/svg" fillRule="evenodd" clipRule="evenodd" aria-hidden="true">
                    <path d="M21.883 12l-7.527 6.235.644.765 9-7.521-9-7.479-.645.764 7.529 6.236h-21.884v1h21.883z"></path>
                </svg>

            </MotionLink>

        </div>
    );
}

export default Routing;
