import { configureStore } from '@reduxjs/toolkit';
import themeSliceReducer from './themeSlice';

// Creates a new store instance (one per browser session, never shared)
export const makeStore = () => configureStore({
    reducer: {
        themeSlice: themeSliceReducer
    },
});
