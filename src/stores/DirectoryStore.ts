import { makeAutoObservable, observable, runInAction } from "mobx";
import { getContacts, getGroups } from "src/api/directoryApi";
import { ContactDto } from "src/types/dto/ContactDto";
import { GroupContactsDto } from "src/types/dto/GroupContactsDto";

type RequestStatus = "idle" | "loading" | "success" | "error";
type EntityWithId = { id: string };

interface ResourceState {
  status: RequestStatus;
  error: string | null;
}

const getErrorMessage = (error: unknown) =>
  error instanceof Error ? error.message : "Не удалось загрузить данные";

export class DirectoryStore {
  contactsById = observable.map<string, ContactDto>();

  groupsById = observable.map<string, GroupContactsDto>();

  contactsState: ResourceState = {
    status: "idle",
    error: null,
  };

  groupsState: ResourceState = {
    status: "idle",
    error: null,
  };

  get contactsStatus() {
    return this.contactsState.status;
  }

  get groupsStatus() {
    return this.groupsState.status;
  }

  get contactsError() {
    return this.contactsState.error;
  }

  get groupsError() {
    return this.groupsState.error;
  }

  constructor() {
    makeAutoObservable(this, {}, { autoBind: true });
  }

  get contacts(): ContactDto[] {
    return Array.from(this.contactsById.values());
  }

  get groups(): GroupContactsDto[] {
    return Array.from(this.groupsById.values());
  }

  get isContactsPending() {
    return this.contactsStatus === "idle" || this.contactsStatus === "loading";
  }

  get isGroupsPending() {
    return this.groupsStatus === "idle" || this.groupsStatus === "loading";
  }

  getContactById(contactId: string) {
    return this.contactsById.get(contactId);
  }

  getGroupById(groupId: string) {
    return this.groupsById.get(groupId);
  }

  getContactsByIds(contactIds: string[]) {
    return contactIds.reduce<ContactDto[]>((result, id) => {
      const contact = this.contactsById.get(id);
      if (contact) {
        result.push(contact);
      }
      return result;
    }, []);
  }

  private canStartLoad(state: ResourceState, force: boolean) {
    if (state.status === "loading") {
      return;
    }

    if (!force && state.status === "success") {
      return;
    }

    return true;
  }

  private async loadResource<TItem extends EntityWithId>(
    resourceMap: Map<string, TItem>,
    state: ResourceState,
    request: () => Promise<TItem[]>,
    force: boolean,
  ) {
    if (!this.canStartLoad(state, force)) {
      return;
    }

    state.status = "loading";
    state.error = null;

    try {
      const items = await request();

      runInAction(() => {
        resourceMap.clear();
        items.forEach((item) => resourceMap.set(item.id, item));
        state.status = "success";
      });
    } catch (error) {
      runInAction(() => {
        state.status = "error";
        state.error = getErrorMessage(error);
      });
    }
  }

  async loadContacts(force = false) {
    await this.loadResource(this.contactsById, this.contactsState, getContacts, force);
  }

  async loadGroups(force = false) {
    await this.loadResource(this.groupsById, this.groupsState, getGroups, force);
  }

  async loadDirectoryData() {
    await Promise.all([this.loadContacts(), this.loadGroups()]);
  }
}
