'use client';

import { useState } from 'react';
import { Provider } from 'react-redux';
import { makeStore } from './store';

// Provides the Redux store to client components
function StoreProvider({ children }) {

    // Lazily create the store once per mount
    const [store] = useState(makeStore);

    return (
        <Provider store={store}>
            {children}
        </Provider>
    );
}

export default StoreProvider;
