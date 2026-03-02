import { GroupContactsDto } from "src/types/dto/GroupContactsDto";
import {
  GroupsAction,
  FETCH_GROUPS_REQUEST,
  FETCH_GROUPS_SUCCESS,
  FETCH_GROUPS_ERROR,
} from "../types";

export const fetchGroupsRequest = (): GroupsAction => ({
  type: FETCH_GROUPS_REQUEST,
});

export const fetchGroupsSuccess = (
  groups: GroupContactsDto[],
): GroupsAction => ({
  type: FETCH_GROUPS_SUCCESS,
  payload: groups,
});

export const fetchGroupsError = (error: string): GroupsAction => ({
  type: FETCH_GROUPS_ERROR,
  payload: error,
});
