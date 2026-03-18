import { PayloadAction, createSlice } from "@reduxjs/toolkit";

interface FavoritesState {
  ids: string[];
}

const initialState: FavoritesState = {
  ids: [],
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    toggleFavorite: (state, action: PayloadAction<string>) => {
      const contactId = action.payload;

      if (state.ids.includes(contactId)) {
        state.ids = state.ids.filter((id) => id !== contactId);
        return;
      }

      state.ids.push(contactId);
    },
  },
});

export const { toggleFavorite } = favoritesSlice.actions;
export const favoritesReducer = favoritesSlice.reducer;
