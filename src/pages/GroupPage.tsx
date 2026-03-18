import React, { memo } from "react";
import { Col, Row, Spinner } from "react-bootstrap";
import { useParams } from "react-router-dom";
import { GroupContactsCard } from "src/components/GroupContactsCard";
import { Empty } from "src/components/Empty";
import { ContactCard } from "src/components/ContactCard";
import { useGetContactsQuery, useGetGroupsQuery } from "src/redux/api/directoryApi";
import { ContactDto } from "src/types/dto/ContactDto";

export const GroupPage = memo(() => {
  const { groupId } = useParams<{ groupId: string }>();

  const { data: groups = [], isLoading: isGroupsLoading } = useGetGroupsQuery();
  const { data: contacts = [], isLoading: isContactsLoading } =
    useGetContactsQuery();

  const groupContacts = groups.find(({ id }) => id === groupId);
  const groupedContacts = groupContacts
    ? contacts.filter(({ id }) => groupContacts.contactIds.includes(id))
    : [];

  if (isGroupsLoading || isContactsLoading) {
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
    <Row className="g-4">
      {groupContacts ? (
        <>
          <Col xxl={12}>
            <Row xxl={3}>
              <Col className="mx-auto">
                <GroupContactsCard groupContacts={groupContacts} />
              </Col>
            </Row>
          </Col>
          <Col>
            <Row xxl={4} className="g-4">
              {groupedContacts.map((contact: ContactDto) => (
                <Col key={contact.id}>
                  <ContactCard contact={contact} withLink />
                </Col>
              ))}
            </Row>
          </Col>
        </>
      ) : (
        <Empty />
      )}
    </Row>
  );
});
