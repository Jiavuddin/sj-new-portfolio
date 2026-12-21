'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import './Notification.css';

// Toast notifications. The parent receives an `add(message)` function through
// `onReady` and can call it to show a message for `timeout` milliseconds.
function Notification({ onReady, timeout = 3000 }) {

    const [items, setItems] = useState([]);

    const nextId = useRef(0);

    const timers = useRef(new Map());

    // Removes a notification and its timer
    const remove = useCallback((key) => {
        clearTimeout(timers.current.get(key));
        timers.current.delete(key);
        setItems(state => state.filter(item => item.key !== key));
    }, []);

    // Shows a new notification
    const add = useCallback((msg) => {
        const key = nextId.current++;
        setItems(state => [...state, { key, msg }]);
        timers.current.set(key, setTimeout(() => remove(key), timeout));
    }, [remove, timeout]);

    // Hands the add function to the parent
    useEffect(() => {
        onReady?.(add);
    }, [onReady, add]);

    // Clears pending timers on unmount
    useEffect(() => {
        const pending = timers.current;
        return () => pending.forEach(timer => clearTimeout(timer));
    }, []);

    return (
        <div className='notification-container' role='status' aria-live='polite'>

            <AnimatePresence>

                {items.map(item => (

                    <motion.div
                        key={item.key}
                        className='notification-message'
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ type: 'spring', stiffness: 125, damping: 20 }}
                    >

                        <div className='notification-content'>

                            {/* Remaining-time bar */}
                            <div className='notification-life' style={{ animationDuration: `${timeout}ms` }} />

                            <p>{item.msg}</p>

                            <button
                                type='button'
                                className='notification-close'
                                aria-label='Dismiss notification'
                                onClick={() => remove(item.key)}
                            >
                                <svg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
                                    <line x1='18' y1='6' x2='6' y2='18'></line>
                                    <line x1='6' y1='6' x2='18' y2='18'></line>
                                </svg>
                            </button>

                        </div>

                    </motion.div>

                ))}

            </AnimatePresence>

        </div>
    );
}

export default Notification;
