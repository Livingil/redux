import { RootState } from "../types";
import { ContactDto } from "src/types/dto/ContactDto";

export const selectFavoriteIds = (state: RootState) => state.favorites.ids;

export const selectFavoritesLoading = (state: RootState) =>
  state.favorites.loading;

export const selectFavoritesError = (state: RootState) => state.favorites.error;

export const selectIsFavorite = (contactId: string) => (state: RootState) =>
  state.favorites.ids.includes(contactId);

export const selectFavoriteContacts = (state: RootState): ContactDto[] => {
  const favoriteIds = state.favorites.ids;
  return state.contacts.items.filter(({ id }) => favoriteIds.includes(id));
};
