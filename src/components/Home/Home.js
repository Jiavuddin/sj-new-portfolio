'use client';

import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'motion/react';
import useMediaQuery from '@/hooks/useMediaQuery';
import getTransitions from '@/utils/transitions';
import TypeWriter from '../Typewriter/Typewriter';
import Routing from '../Routing/Routing';
import Footer from '../Footer/Footer';
import './Home.css';

function Home() {

    // Maintains Screen Orientation
    const isPortrait = useMediaQuery('(orientation: portrait)');

    return (
        <div className='home-main-div'>

            <Container fluid className='home-container'>

                <Row>

                    <Col xs={12} md={isPortrait ? 12 : 5} className='home-image-col'>

                        <div className='d-flex flex-column justify-content-start align-items-start'>

                            {/* Renders Home Logo */}
                            <motion.img
                                alt="Syed Jiavuddin"
                                src='/assets/Home Image/home logo.png'
                                className='home-img'
                                {...getTransitions(1)}
                            />

                        </div>

                    </Col>

                    <Col xs={12} md={isPortrait ? 12 : 7}>

                        <div className='d-flex flex-column justify-content-start justify-content-md-center align-items-start h-100'>

                            {/* Renders Greeting Section */}
                            <motion.p className='home-greetings-h1 h1' {...getTransitions(1)}>
                                Hello
                                <span className='home-greetings-wave' aria-hidden='true'>👋</span>
                            </motion.p>

                            {/* Renders Name Section */}
                            <div>
                                <motion.h1 data-text="I'M SYED JIAVUDDIN" className='home-name-h1' {...getTransitions(1.3)}>
                                    <mark className="mark">I&apos;M SYED JIAVUDDIN</mark>
                                </motion.h1>
                            </div>

                            {/* Renders Typewriter Section */}
                            <motion.span className='home-typewriter-span' {...getTransitions(1.6)}>
                                <TypeWriter />
                            </motion.span>

                            {/* Renders Routing Component */}
                            <Routing />

                            {/* Renders Footer Component */}
                            <Footer cond={true} />

                        </div>

                    </Col>

                </Row>

            </Container>

        </div>
    );
};

export default Home;
