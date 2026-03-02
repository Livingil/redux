import React, { FC } from "react";
import { useSelector } from "react-redux";
import { Col, Row, Spinner } from "react-bootstrap";
import { useParams } from "react-router-dom";
import {
  selectContactById,
  selectContactsLoading,
} from "src/redux/selectors/contactSelectors";
import { ContactCard } from "src/components/ContactCard";
import { Empty } from "src/components/Empty";

export const ContactPage: FC = () => {
  const { contactId } = useParams<{ contactId: string }>();

  const contact = useSelector(selectContactById(contactId || ""));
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
    <Row xxl={3}>
      <Col className={"mx-auto"}>
        {contact ? <ContactCard contact={contact} /> : <Empty />}
      </Col>
    </Row>
  );
};
