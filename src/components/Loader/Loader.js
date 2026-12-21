'use client';

import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import './Loader.css';

function Loader() {

    // Access App Theme
    const theme = useSelector(state => state.themeSlice.theme);

    // Handles Loader Transition
    const [flag, setFlag] = useState(false);

    // Handles Hexagon drawing
    const [drawHexagon, setDrawHexagon] = useState(false);

    // Handles Loader Animation Timing
    useEffect(() => {

        let fadeTimeout;

        const drawTimeout = setTimeout(() => {

            setDrawHexagon(true);

            fadeTimeout = setTimeout(() => {
                setFlag(true);
            }, 4000);

        }, 2000);

        return () => {
            clearTimeout(drawTimeout);
            clearTimeout(fadeTimeout);
        };

    }, []);

    return (
        <div className='d-flex flex-column justify-content-center align-items-center loader-div' role="status" aria-label="Loading Syed Jiavuddin's portfolio">

            {/* Renders Loader Overlay Section */}
            <div className={`overlay ${flag ? 'transitioning' : ''} ${theme ? '' : 'dark'}`}>

                {/* Renders Loader page Section */}
                <div className={`page ${flag ? 'fade-out' : ''} ${theme ? '' : 'dark'}`}>

                    {/* Renders Hexagon */}
                    <div className={drawHexagon ? "hexagon-container" : ""}>
                        {drawHexagon ? (
                            <>
                                <svg className={`hexagon ${theme ? '' : 'dark'}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 115.47" aria-hidden="true">
                                    <polygon points="50,2.8868 97.8868,29.8868 97.8868,85.5832 50,112.47 2.1132,85.5832 2.1132,29.8868" />
                                </svg>
                                <div className="text" aria-hidden="true">S J</div>
                            </>
                        ) : null}
                    </div>

                    {/* Renders Name */}
                    <div className='w-100'>
                        {drawHexagon ? (
                            <h1 className='loader-h1'>Syed Jiavuddin</h1>
                        ) : null}
                    </div>

                </div>

            </div>

        </div>
    );
}

export default Loader;
