import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { directoryApi } from "src/redux/api/directoryApi";
import { favoritesReducer } from "src/redux/slices/favoritesSlice";

export const store = configureStore({
  reducer: {
    favorites: favoritesReducer,
    [directoryApi.reducerPath]: directoryApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(directoryApi.middleware),
});

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
