import React, { useEffect } from "react";
import "./MainApp.scss";
import { ThemeProvider } from "react-bootstrap";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Provider, useDispatch } from "react-redux";
import { Layout } from "src/components/Layout";
import {
  ContactListPage,
  GroupPage,
  ContactPage,
  FavoritListPage,
  GroupListPage,
} from "src/pages";
import { store } from "src/redux/store";
import { fetchContacts } from "src/redux/thunks/contactThunks";
import { fetchGroups } from "src/redux/thunks/groupThunks";
import { fetchFavorites } from "src/redux/thunks/favoriteThunks";

const AppInitializer = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchContacts() as any);
    dispatch(fetchGroups() as any);
    dispatch(fetchFavorites() as any);
  }, [dispatch]);

  return (
    <ThemeProvider
      breakpoints={["xxxl", "xxl", "xl", "lg", "md", "sm", "xs", "xxs"]}
      minBreakpoint="xxs"
    >
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<ContactListPage />} />
            <Route path="contact">
              <Route index element={<ContactListPage />} />
              <Route path=":contactId" element={<ContactPage />} />
            </Route>
            <Route path="groups">
              <Route index element={<GroupListPage />} />
              <Route path=":groupId" element={<GroupPage />} />
            </Route>
            <Route path="favorit" element={<FavoritListPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
};

export const MainApp = () => {
  return (
    <Provider store={store}>
      <AppInitializer />
    </Provider>
  );
};
