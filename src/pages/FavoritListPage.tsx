import React, { memo } from "react";
import { useAppSelector } from "src/redux/hooks";
import { Col, Row, Spinner } from "react-bootstrap";
import { ContactCard } from "src/components/ContactCard";
import { useGetContactsQuery } from "src/redux/api/directoryApi";
import { ContactDto } from "src/types/dto/ContactDto";

export const FavoritListPage = memo(() => {
  const { data: contacts = [], isLoading } = useGetContactsQuery();
  const favoriteIds = useAppSelector((state) => state.favorites.ids);

  const favoriteContacts = contacts.filter((contact) =>
    favoriteIds.includes(contact.id),
  );

  if (isLoading) {
    return (
      <Row xxl={1} className="text-center">
        <Col>
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Loading...</span>
          </Spinner>
        </Col>
      </Row>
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
