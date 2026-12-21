'use client';

import { useEffect, useState } from 'react';
import './Typewriter.css';

// Roles cycled by the typewriter
const strings = [
    "React Js Developer",
    "Front End Developer",
    "MERN Stack Developer",
    "Full Stack Developer"
];

const TYPE_DELAY_MS = 80;
const DELETE_DELAY_MS = 50;
const PAUSE_MS = 1500;

// Renders TypeWriter (types each string, pauses, deletes it, then moves on)
function TypeWriter() {

    const [index, setIndex] = useState(0);

    const [text, setText] = useState('');

    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {

        const fullText = strings[index];

        let delay = isDeleting ? DELETE_DELAY_MS : TYPE_DELAY_MS;

        if (!isDeleting && text === fullText) {
            delay = PAUSE_MS;
        }

        const timeout = setTimeout(() => {

            if (!isDeleting && text === fullText) {
                setIsDeleting(true);
            }
            else if (isDeleting && text === '') {
                setIsDeleting(false);
                setIndex((index + 1) % strings.length);
            }
            else {
                setText(isDeleting ? fullText.slice(0, text.length - 1) : fullText.slice(0, text.length + 1));
            }

        }, delay);

        return () => clearTimeout(timeout);

    }, [index, text, isDeleting]);

    return (
        <span className="Typewriter" aria-label={strings.join(', ')}>
            <span className="Typewriter__wrapper" aria-hidden="true">{text}</span>
            <span className="Typewriter__cursor" aria-hidden="true">|</span>
        </span>
    );
}

export default TypeWriter;
