import { memo, useEffect } from "react";
import { observer } from "mobx-react-lite";
import { Col, Row } from "react-bootstrap";
import { ContactCard } from "src/components/ContactCard";
import { RequestState } from "src/components/RequestState";
import { useDirectoryStore, useFavoritesStore } from "src/stores/StoreProvider";
import { ContactDto } from "src/types/dto/ContactDto";

const FavoritListPageView = observer(() => {
  const directoryStore = useDirectoryStore();
  const favoritesStore = useFavoritesStore();

  useEffect(() => {
    void directoryStore.loadContacts();
  }, [directoryStore]);

  const favoriteContacts = directoryStore.contacts.filter((contact) =>
    favoritesStore.isFavorite(contact.id),
  );

  if (directoryStore.isContactsPending || directoryStore.contactsError) {
    return (
      <RequestState
        isPending={directoryStore.isContactsPending}
        errorMessage={directoryStore.contactsError}
      />
    );
  }

  return (
    <Row xxl={4} className="g-4">
      {favoriteContacts.map((contact: ContactDto) => (
        <Col key={contact.id}>
          <ContactCard contact={contact} withLink />
        </Col>
      ))}
    </Row>
  );
});

export const FavoritListPage = memo(FavoritListPageView);
