import { createContext, useContext, type ReactNode } from "react";
import { RootStore } from "src/stores/RootStore";

const rootStore = new RootStore();

const StoreContext = createContext<RootStore>(rootStore);

interface StoreProviderProps {
  children: ReactNode;
}

export const StoreProvider = ({ children }: StoreProviderProps) => {
  return <StoreContext.Provider value={rootStore}>{children}</StoreContext.Provider>;
};

export const useRootStore = () => useContext(StoreContext);

export const useDirectoryStore = () => useRootStore().directoryStore;

export const useFavoritesStore = () => useRootStore().favoritesStore;
