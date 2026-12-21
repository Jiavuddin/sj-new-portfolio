import { createSlice } from '@reduxjs/toolkit';

// Initializes Theme Slice state.
// `true` = light theme. The real preference (session choice or system setting)
// is applied on the client by AppShell, because storage and matchMedia don't
// exist while pages are prerendered.
const initialState = {
    theme: true,
};

// Configures Theme Slice
export const themeSlice = createSlice({
    name: 'theme',
    initialState,
    reducers: {
        changeTheme: (state, action) => {
            state.theme = action.payload;
        },
    },
});

// Theme Slice Actions
export const { changeTheme } = themeSlice.actions;

export default themeSlice.reducer;
