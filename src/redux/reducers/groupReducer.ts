import { GroupsState, GroupsAction } from "../types";
import {
  FETCH_GROUPS_REQUEST,
  FETCH_GROUPS_SUCCESS,
  FETCH_GROUPS_ERROR,
} from "../types";

const initialState: GroupsState = {
  items: [],
  loading: false,
  error: null,
};

export const groupsReducer = (
  state: GroupsState = initialState,
  action: GroupsAction,
): GroupsState => {
  switch (action.type) {
    case FETCH_GROUPS_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case FETCH_GROUPS_SUCCESS:
      return {
        ...state,
        items: action.payload,
        loading: false,
        error: null,
      };
    case FETCH_GROUPS_ERROR:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};
