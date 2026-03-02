import { createStore, combineReducers, applyMiddleware, compose } from "redux";
import { thunk } from "redux-thunk";
import { contactsReducer } from "./reducers/contactReducer";
import { groupsReducer } from "./reducers/groupReducer";
import { favoritesReducer } from "./reducers/favoriteReducer";

const rootReducer = combineReducers({
  contacts: contactsReducer,
  groups: groupsReducer,
  favorites: favoritesReducer,
});

const middleware = [thunk];

const composeEnhancers =
  (typeof window !== "undefined" &&
    (window as any).__REDUX_DEVTOOLS_EXTENSION_COMPOSE__) ||
  compose;

export const store = createStore(
  rootReducer,
  composeEnhancers(applyMiddleware(...middleware)),
);

export type AppStore = typeof store;
export type AppDispatch = AppStore["dispatch"];
