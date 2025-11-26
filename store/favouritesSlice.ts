import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Book {
    key: string;
    title: string;
    author_name?: string[];
    cover_i?: number;
    first_publish_year?: number;
    description?: string; // Added for details
}

interface FavouritesState {
    items: Book[];
}

const initialState: FavouritesState = {
    items: [],
};

const favouritesSlice = createSlice({
    name: 'favourites',
    initialState,
    reducers: {
        addFavourite: (state, action: PayloadAction<Book>) => {
            if (!state.items.find((item) => item.key === action.payload.key)) {
                state.items.push(action.payload);
            }
        },
        removeFavourite: (state, action: PayloadAction<string>) => {
            state.items = state.items.filter((item) => item.key !== action.payload);
        },
    },
});

export const { addFavourite, removeFavourite } = favouritesSlice.actions;
export default favouritesSlice.reducer;
