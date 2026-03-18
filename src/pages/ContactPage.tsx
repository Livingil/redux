import React, { FC } from "react";
import { Col, Row, Spinner } from "react-bootstrap";
import { useParams } from "react-router-dom";
import { ContactCard } from "src/components/ContactCard";
import { Empty } from "src/components/Empty";
import { useGetContactsQuery } from "src/redux/api/directoryApi";

export const ContactPage: FC = () => {
  const { contactId } = useParams<{ contactId: string }>();
  const { data: contacts = [], isLoading } = useGetContactsQuery();

  const contact = contacts.find(({ id }) => id === contactId);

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
    <Row xxl={3}>
      <Col className="mx-auto">{contact ? <ContactCard contact={contact} /> : <Empty />}</Col>
    </Row>
  );
};
