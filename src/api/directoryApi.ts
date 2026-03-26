import { REACT_APP_API_URL } from "src/constants/env";
import { ContactDto } from "src/types/dto/ContactDto";
import { GroupContactsDto } from "src/types/dto/GroupContactsDto";

const baseUrl = REACT_APP_API_URL || "/api/";

const normalizeBaseUrl = (url: string) => (url.endsWith("/") ? url : `${url}/`);

const buildUrl = (resource: string) => `${normalizeBaseUrl(baseUrl)}${resource}`;

const fetchJson = async <TResponse>(resource: string): Promise<TResponse> => {
  const response = await fetch(buildUrl(resource));

  if (!response.ok) {
    throw new Error(`Ошибка загрузки "${resource}": ${response.status}`);
  }

  return (await response.json()) as TResponse;
};

const fetchWithFallback = async <TResponse>(
  primaryResource: string,
  fallbackResource: string,
): Promise<TResponse> => {
  try {
    return await fetchJson<TResponse>(primaryResource);
  } catch (primaryError) {
    try {
      return await fetchJson<TResponse>(fallbackResource);
    } catch {
      throw primaryError;
    }
  }
};

export const getContacts = () =>
  fetchWithFallback<ContactDto[]>("contacts", "contacts.json");

export const getGroups = () =>
  fetchWithFallback<GroupContactsDto[]>("groups", "groups.json");

