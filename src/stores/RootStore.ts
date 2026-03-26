import { DirectoryStore } from "src/stores/DirectoryStore";
import { FavoritesStore } from "src/stores/FavoritesStore";

export class RootStore {
  directoryStore = new DirectoryStore();

  favoritesStore = new FavoritesStore();
}

