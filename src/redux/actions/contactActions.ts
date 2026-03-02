import { ContactDto } from "src/types/dto/ContactDto";
import {
  ContactsAction,
  FETCH_CONTACTS_REQUEST,
  FETCH_CONTACTS_SUCCESS,
  FETCH_CONTACTS_ERROR,
} from "../types";

export const fetchContactsRequest = (): ContactsAction => ({
  type: FETCH_CONTACTS_REQUEST,
});

export const fetchContactsSuccess = (
  contacts: ContactDto[],
): ContactsAction => ({
  type: FETCH_CONTACTS_SUCCESS,
  payload: contacts,
});

export const fetchContactsError = (error: string): ContactsAction => ({
  type: FETCH_CONTACTS_ERROR,
  payload: error,
});
