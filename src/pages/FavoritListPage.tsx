import React, { memo } from 'react';
import { useSelector } from 'react-redux';
import { Col, Row, Spinner } from 'react-bootstrap';
import { ContactCard } from 'src/components/ContactCard';
import { selectFavoriteContacts } from 'src/redux/selectors/favoriteSelectors';
import { selectContactsLoading } from 'src/redux/selectors/contactSelectors';
import { ContactDto } from 'src/types/dto/ContactDto';

export const FavoritListPage = memo(() => {
  const contacts = useSelector(selectFavoriteContacts);
  const loading = useSelector(selectContactsLoading);

  if (loading) {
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
      {contacts.map((contact: ContactDto) => (
        <Col key={contact.id}>
          <ContactCard contact={contact} withLink />
        </Col>
      ))}
    </Row>
  );
});
