import React, { memo } from "react";
import { useSelector } from "react-redux";
import { Col, Row, Spinner } from "react-bootstrap";
import { useParams } from "react-router-dom";
import {
  selectGroupById,
  selectGroupContacts,
  selectGroupsLoading,
} from "src/redux/selectors/groupSelectors";
import { selectContactsLoading } from "src/redux/selectors/contactSelectors";
import { GroupContactsCard } from "src/components/GroupContactsCard";
import { Empty } from "src/components/Empty";
import { ContactCard } from "src/components/ContactCard";
import { ContactDto } from "src/types/dto/ContactDto";

export const GroupPage = memo(() => {
  const { groupId } = useParams<{ groupId: string }>();

  const groupContacts = useSelector(selectGroupById(groupId || ""));
  const contacts = useSelector(selectGroupContacts(groupId || ""));
  const groupsLoading = useSelector(selectGroupsLoading);
  const contactsLoading = useSelector(selectContactsLoading);

  const loading = groupsLoading || contactsLoading;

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
              {contacts.map((contact: ContactDto) => (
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
