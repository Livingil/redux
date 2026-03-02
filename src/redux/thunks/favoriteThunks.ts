import { ThunkAction } from "redux-thunk";
import { RootState, FavoritesAction } from "../types";
import {
  fetchFavoritesRequest,
  fetchFavoritesSuccess,
  fetchFavoritesError,
} from "../actions/favoriteActions";
import { DATA_CONTACT } from "src/__data__";

const SIMULATE_DELAY = 300;

export const fetchFavorites = (): ThunkAction<
  Promise<void>,
  RootState,
  unknown,
  FavoritesAction
> => {
  return async (dispatch) => {
    dispatch(fetchFavoritesRequest());

    try {
      await new Promise((resolve) => setTimeout(resolve, SIMULATE_DELAY));
      const initialFavorites = DATA_CONTACT.slice(0, 4).map(
        (contact) => contact.id,
      );
      dispatch(fetchFavoritesSuccess(initialFavorites));
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Unknown error";
      dispatch(fetchFavoritesError(errorMessage));
    }
  };
};
