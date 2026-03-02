import { ThunkAction } from "redux-thunk";
import { RootState, GroupsAction } from "../types";
import {
  fetchGroupsRequest,
  fetchGroupsSuccess,
  fetchGroupsError,
} from "../actions/groupActions";
import { DATA_GROUP_CONTACT } from "src/__data__";

const SIMULATE_DELAY = 500;

export const fetchGroups = (): ThunkAction<
  Promise<void>,
  RootState,
  unknown,
  GroupsAction
> => {
  return async (dispatch) => {
    dispatch(fetchGroupsRequest());

    try {
      await new Promise((resolve) => setTimeout(resolve, SIMULATE_DELAY));
      dispatch(fetchGroupsSuccess(DATA_GROUP_CONTACT));
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Unknown error";
      dispatch(fetchGroupsError(errorMessage));
    }
  };
};
