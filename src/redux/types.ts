import { ContactDto } from "src/types/dto/ContactDto";
import { GroupContactsDto } from "src/types/dto/GroupContactsDto";

export const FETCH_CONTACTS_REQUEST = "FETCH_CONTACTS_REQUEST";
export const FETCH_CONTACTS_SUCCESS = "FETCH_CONTACTS_SUCCESS";
export const FETCH_CONTACTS_ERROR = "FETCH_CONTACTS_ERROR";

export const FETCH_GROUPS_REQUEST = "FETCH_GROUPS_REQUEST";
export const FETCH_GROUPS_SUCCESS = "FETCH_GROUPS_SUCCESS";
export const FETCH_GROUPS_ERROR = "FETCH_GROUPS_ERROR";

export const FETCH_FAVORITES_REQUEST = "FETCH_FAVORITES_REQUEST";
export const FETCH_FAVORITES_SUCCESS = "FETCH_FAVORITES_SUCCESS";
export const FETCH_FAVORITES_ERROR = "FETCH_FAVORITES_ERROR";
export const TOGGLE_FAVORITE = "TOGGLE_FAVORITE";

export interface ContactsState {
  items: ContactDto[];
  loading: boolean;
  error: string | null;
}

export interface GroupsState {
  items: GroupContactsDto[];
  loading: boolean;
  error: string | null;
}

export interface FavoritesState {
  ids: string[];
  loading: boolean;
  error: string | null;
}

export interface RootState {
  contacts: ContactsState;
  groups: GroupsState;
  favorites: FavoritesState;
}

export interface FetchContactsRequestAction {
  type: typeof FETCH_CONTACTS_REQUEST;
}

export interface FetchContactsSuccessAction {
  type: typeof FETCH_CONTACTS_SUCCESS;
  payload: ContactDto[];
}

export interface FetchContactsErrorAction {
  type: typeof FETCH_CONTACTS_ERROR;
  payload: string;
}

export interface FetchGroupsRequestAction {
  type: typeof FETCH_GROUPS_REQUEST;
}

export interface FetchGroupsSuccessAction {
  type: typeof FETCH_GROUPS_SUCCESS;
  payload: GroupContactsDto[];
}

export interface FetchGroupsErrorAction {
  type: typeof FETCH_GROUPS_ERROR;
  payload: string;
}

export interface FetchFavoritesRequestAction {
  type: typeof FETCH_FAVORITES_REQUEST;
}

export interface FetchFavoritesSuccessAction {
  type: typeof FETCH_FAVORITES_SUCCESS;
  payload: string[];
}

export interface FetchFavoritesErrorAction {
  type: typeof FETCH_FAVORITES_ERROR;
  payload: string;
}

export interface ToggleFavoriteAction {
  type: typeof TOGGLE_FAVORITE;
  payload: string;
}

export type ContactsAction =
  | FetchContactsRequestAction
  | FetchContactsSuccessAction
  | FetchContactsErrorAction;

export type GroupsAction =
  | FetchGroupsRequestAction
  | FetchGroupsSuccessAction
  | FetchGroupsErrorAction;

export type FavoritesAction =
  | FetchFavoritesRequestAction
  | FetchFavoritesSuccessAction
  | FetchFavoritesErrorAction
  | ToggleFavoriteAction;
