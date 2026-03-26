import { useEffect, type FC } from "react";
import { observer } from "mobx-react-lite";
import { Col, Row } from "react-bootstrap";
import { useParams } from "react-router-dom";
import { ContactCard } from "src/components/ContactCard";
import { Empty } from "src/components/Empty";
import { RequestState } from "src/components/RequestState";
import { useDirectoryStore } from "src/stores/StoreProvider";

export const ContactPage: FC = observer(() => {
  const { contactId } = useParams<{ contactId: string }>();
  const directoryStore = useDirectoryStore();

  useEffect(() => {
    void directoryStore.loadContacts();
  }, [directoryStore]);

  const contact = contactId ? directoryStore.getContactById(contactId) : undefined;

  if (directoryStore.isContactsPending || directoryStore.contactsError) {
    return (
      <RequestState
        isPending={directoryStore.isContactsPending}
        errorMessage={directoryStore.contactsError}
      />
    );
  }

  return (
    <Row xxl={3}>
      <Col className="mx-auto">{contact ? <ContactCard contact={contact} /> : <Empty />}</Col>
    </Row>
  );
});
