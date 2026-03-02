import {
  FavoritesAction,
  FETCH_FAVORITES_REQUEST,
  FETCH_FAVORITES_SUCCESS,
  FETCH_FAVORITES_ERROR,
  TOGGLE_FAVORITE,
} from "../types";

export const fetchFavoritesRequest = (): FavoritesAction => ({
  type: FETCH_FAVORITES_REQUEST,
});

export const fetchFavoritesSuccess = (
  favoriteIds: string[],
): FavoritesAction => ({
  type: FETCH_FAVORITES_SUCCESS,
  payload: favoriteIds,
});

export const fetchFavoritesError = (error: string): FavoritesAction => ({
  type: FETCH_FAVORITES_ERROR,
  payload: error,
});

export const toggleFavorite = (contactId: string): FavoritesAction => ({
  type: TOGGLE_FAVORITE,
  payload: contactId,
});
