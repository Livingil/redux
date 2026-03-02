import { ContactsState, ContactsAction } from "../types";
import {
  FETCH_CONTACTS_REQUEST,
  FETCH_CONTACTS_SUCCESS,
  FETCH_CONTACTS_ERROR,
} from "../types";

const initialState: ContactsState = {
  items: [],
  loading: false,
  error: null,
};

export const contactsReducer = (
  state: ContactsState = initialState,
  action: ContactsAction,
): ContactsState => {
  switch (action.type) {
    case FETCH_CONTACTS_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case FETCH_CONTACTS_SUCCESS:
      return {
        ...state,
        items: action.payload,
        loading: false,
        error: null,
      };
    case FETCH_CONTACTS_ERROR:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};
