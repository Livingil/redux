import { ThunkAction } from "redux-thunk";
import { RootState, ContactsAction } from "../types";
import {
  fetchContactsRequest,
  fetchContactsSuccess,
  fetchContactsError,
} from "../actions/contactActions";
import { DATA_CONTACT } from "src/__data__";

const SIMULATE_DELAY = 500;

export const fetchContacts = (): ThunkAction<
  Promise<void>,
  RootState,
  unknown,
  ContactsAction
> => {
  return async (dispatch) => {
    dispatch(fetchContactsRequest());

    try {
      await new Promise((resolve) => setTimeout(resolve, SIMULATE_DELAY));
      dispatch(fetchContactsSuccess(DATA_CONTACT));
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Unknown error";
      dispatch(fetchContactsError(errorMessage));
    }
  };
};
