import { makeAutoObservable, observable } from "mobx";

export class FavoritesStore {
  ids = observable.set<string>();

  constructor() {
    makeAutoObservable(this, {}, { autoBind: true });
  }

  toggleFavorite(contactId: string) {
    if (this.ids.has(contactId)) {
      this.ids.delete(contactId);
      return;
    }

    this.ids.add(contactId);
  }

  isFavorite(contactId: string) {
    return this.ids.has(contactId);
  }

  get favoriteIds() {
    return Array.from(this.ids.values());
  }
}

