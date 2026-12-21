'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import useMediaQuery from '@/hooks/useMediaQuery';
import projects from '@/data/projects';
import getTransitions from '@/utils/transitions';
import { getProjectDetailsPath } from '@/utils/constants/routingConstants';
import Routing from '../Routing/Routing';
import Footer from '../Footer/Footer';
import './Projects.css';

// Newest projects first
const projectsData = [...projects].reverse();

const MotionLink = motion.create(Link);

function Projects() {

    // Handles Screen Mode
    const isDesktop = useMediaQuery('(min-width: 768px)');

    // Handles Project card Hover
    const [hoveredCard, setHoveredCard] = useState(null);

    return (
        <div className='projects-div'>

            {/* Renders Projects Heading */}
            <motion.h1 className='projects-h1 mt-2 mb-4' {...getTransitions(1)}>Projects.</motion.h1>

            <div className='projects-cards-div mb-4'>

                {/* Renders Projects Data */}
                {projectsData.map(item => (

                    <MotionLink
                        key={`${item.title}-${item.id}`}
                        href={getProjectDetailsPath(item.id)}
                        className="d-flex align-items-start projects-card-div projects-card-link"
                        aria-label={`${item.title} — ${item.desc}`}
                        onMouseEnter={() => setHoveredCard(item.id)}
                        onMouseLeave={() => setHoveredCard(null)}
                        onFocus={() => setHoveredCard(item.id)}
                        onBlur={() => setHoveredCard(null)}
                        {...getTransitions(1.3)}
                    >

                        <div className='projects-card-inside-div'>

                            {/* Renders Project Image */}
                            <picture className='projects-card-picture'>
                                <source srcSet={`/assets/Projects/${item.src}/${item.src}.webp`} type="image/webp" />
                                <img className='projects-card-img' src={`/assets/Projects/${item.src}/${item.src}.png`} alt={item.alt} loading="lazy" />
                            </picture>

                        </div>

                        {/* Renders Project Overlay Card */}
                        {((isDesktop && hoveredCard === item.id) || (!isDesktop)) && (

                            <div className='project-card-overlay'>

                                {/* Renders Project Title */}
                                <motion.h2 className='project-card-overlay-h1 h1 ml-2' {...getTransitions(isDesktop ? 0.3 : 1.3)}>{item.title}</motion.h2>

                                {/* Renders Project Description */}
                                <motion.p className='project-card-overlay-p ml-2' {...getTransitions(isDesktop ? 0.6 : 1.6)}>{item.desc}</motion.p>

                                {/* Renders Skilled Used in Project */}
                                <div className='project-card-btn-div ml-2 mb-3 mb-lg-4'>
                                    {item.techUsed.map(techItem => (
                                        <motion.span
                                            key={`${item.title}-${item.id}-${techItem}`}
                                            className='project-card-btn'
                                            {...getTransitions(isDesktop ? 0.9 : 1.9)}
                                        >
                                            {techItem}
                                        </motion.span>
                                    ))}
                                </div>

                            </div>
                        )}

                    </MotionLink>

                ))}

            </div>

            {/* Renders Route Component */}
            <Routing />

            {/* Renders Footer Component */}
            <Footer cond={true} />

            {/* Adjust Spacing at the bottom of the screen */}
            <div className='pt-5'></div>

        </div>
    );
}

export default Projects;
