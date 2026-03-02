import { FavoritesState, FavoritesAction } from "../types";
import {
  FETCH_FAVORITES_REQUEST,
  FETCH_FAVORITES_SUCCESS,
  FETCH_FAVORITES_ERROR,
  TOGGLE_FAVORITE,
} from "../types";

const initialState: FavoritesState = {
  ids: [],
  loading: false,
  error: null,
};

export const favoritesReducer = (
  state: FavoritesState = initialState,
  action: FavoritesAction,
): FavoritesState => {
  switch (action.type) {
    case FETCH_FAVORITES_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case FETCH_FAVORITES_SUCCESS:
      return {
        ...state,
        ids: action.payload,
        loading: false,
        error: null,
      };
    case FETCH_FAVORITES_ERROR:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    case TOGGLE_FAVORITE: {
      const contactId = action.payload;
      const isFavorite = state.ids.includes(contactId);
      return {
        ...state,
        ids: isFavorite
          ? state.ids.filter((id) => id !== contactId)
          : [...state.ids, contactId],
      };
    }
    default:
      return state;
  }
};
