import { RootState } from "../types";

export const selectContacts = (state: RootState) => state.contacts.items;

export const selectContactsLoading = (state: RootState) =>
  state.contacts.loading;

export const selectContactsError = (state: RootState) => state.contacts.error;

export const selectContactById = (contactId: string) => (state: RootState) =>
  state.contacts.items.find(({ id }) => id === contactId);

export const selectFilteredContacts =
  (name?: string, groupId?: string) => (state: RootState) => {
    let filtered = state.contacts.items;

    if (name) {
      const lowerName = name.toLowerCase();
      filtered = filtered.filter(({ name: contactName }) =>
        contactName.toLowerCase().includes(lowerName),
      );
    }

    if (groupId) {
      const group = state.groups.items.find(({ id }) => id === groupId);
      if (group) {
        filtered = filtered.filter(({ id }) => group.contactIds.includes(id));
      }
    }

    return filtered;
  };
