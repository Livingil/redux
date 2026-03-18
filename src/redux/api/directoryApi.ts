import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { REACT_APP_API_URL } from "src/constants/env";
import { ContactDto } from "src/types/dto/ContactDto";
import { GroupContactsDto } from "src/types/dto/GroupContactsDto";

const baseUrl = REACT_APP_API_URL || "/api/";

export const directoryApi = createApi({
  reducerPath: "directoryApi",
  baseQuery: fetchBaseQuery({ baseUrl }),
  endpoints: (builder) => ({
    getContacts: builder.query<ContactDto[], void>({
      queryFn: async (_arg, _api, _extraOptions, baseQuery) => {
        const primaryResult = await baseQuery("contacts");

        if (!primaryResult.error) {
          return { data: primaryResult.data as ContactDto[] };
        }

        const fallbackResult = await baseQuery("contacts.json");

        if (!fallbackResult.error) {
          return { data: fallbackResult.data as ContactDto[] };
        }

        return { error: primaryResult.error };
      },
    }),
    getGroups: builder.query<GroupContactsDto[], void>({
      queryFn: async (_arg, _api, _extraOptions, baseQuery) => {
        const primaryResult = await baseQuery("groups");

        if (!primaryResult.error) {
          return { data: primaryResult.data as GroupContactsDto[] };
        }

        const fallbackResult = await baseQuery("groups.json");

        if (!fallbackResult.error) {
          return { data: fallbackResult.data as GroupContactsDto[] };
        }

        return { error: primaryResult.error };
      },
    }),
  }),
});

export const { useGetContactsQuery, useGetGroupsQuery } = directoryApi;
