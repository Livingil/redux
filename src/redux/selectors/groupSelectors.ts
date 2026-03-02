import { RootState } from "../types";

export const selectGroups = (state: RootState) => state.groups.items;

export const selectGroupsLoading = (state: RootState) => state.groups.loading;

export const selectGroupsError = (state: RootState) => state.groups.error;

export const selectGroupById = (groupId: string) => (state: RootState) =>
  state.groups.items.find(({ id }) => id === groupId);

export const selectGroupContacts = (groupId: string) => (state: RootState) => {
  const group = state.groups.items.find(({ id }) => id === groupId);
  if (!group) {
    return [];
  }

  return state.contacts.items.filter(({ id }) => group.contactIds.includes(id));
};
