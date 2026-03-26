import { memo, useEffect } from "react";
import { observer } from "mobx-react-lite";
import { Col, Row } from "react-bootstrap";
import { useParams } from "react-router-dom";
import { ContactCard } from "src/components/ContactCard";
import { Empty } from "src/components/Empty";
import { GroupContactsCard } from "src/components/GroupContactsCard";
import { RequestState } from "src/components/RequestState";
import { useDirectoryStore } from "src/stores/StoreProvider";
import { ContactDto } from "src/types/dto/ContactDto";

const GroupPageView = observer(() => {
  const { groupId } = useParams<{ groupId: string }>();
  const directoryStore = useDirectoryStore();

  useEffect(() => {
    void directoryStore.loadDirectoryData();
  }, [directoryStore]);

  const groupContacts = groupId ? directoryStore.getGroupById(groupId) : undefined;
  const groupedContacts = groupContacts
    ? directoryStore.getContactsByIds(groupContacts.contactIds)
    : [];

  const isPending = directoryStore.isGroupsPending || directoryStore.isContactsPending;
  const errorMessage = directoryStore.contactsError || directoryStore.groupsError;

  if (isPending || errorMessage) {
    return <RequestState isPending={isPending} errorMessage={errorMessage} />;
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

export const GroupPage = memo(GroupPageView);
