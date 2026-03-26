import { memo, useEffect, useMemo, useState } from "react";
import { observer } from "mobx-react-lite";
import { Col, Row } from "react-bootstrap";
import { ContactCard } from "src/components/ContactCard";
import { FilterForm, FilterFormValues } from "src/components/FilterForm";
import { RequestState } from "src/components/RequestState";
import { useDirectoryStore } from "src/stores/StoreProvider";
import { ContactDto } from "src/types/dto/ContactDto";

const ContactListPageView = observer(() => {
  const directoryStore = useDirectoryStore();
  const [filterValues, setFilterValues] = useState<Partial<FilterFormValues>>({});

  useEffect(() => {
    void directoryStore.loadDirectoryData();
  }, [directoryStore]);

  const contacts = directoryStore.contacts;
  const groups = directoryStore.groups;

  const filteredContacts = useMemo(() => {
    let filtered = contacts;

    if (filterValues.name) {
      const lowerName = filterValues.name.toLowerCase();
      filtered = filtered.filter(({ name }) => name.toLowerCase().includes(lowerName));
    }

    if (filterValues.groupId) {
      const group = groups.find(({ id }) => id === filterValues.groupId);
      if (group) {
        filtered = filtered.filter(({ id }) => group.contactIds.includes(id));
      }
    }

    return filtered;
  }, [contacts, groups, filterValues.name, filterValues.groupId]);

  const onSubmit = (fv: Partial<FilterFormValues>) => {
    setFilterValues(fv);
  };

  const isPending = directoryStore.isContactsPending || directoryStore.isGroupsPending;
  const errorMessage = directoryStore.contactsError || directoryStore.groupsError;

  if (isPending || errorMessage) {
    return <RequestState isPending={isPending} errorMessage={errorMessage} />;
  }

  return (
    <Row xxl={1}>
      <Col className="mb-3">
        <FilterForm
          groupContactsList={groups}
          initialValues={filterValues}
          onSubmit={onSubmit}
        />
      </Col>
      <Col>
        <Row xxl={4} className="g-4">
          {filteredContacts.map((contact: ContactDto) => (
            <Col key={contact.id}>
              <ContactCard contact={contact} withLink />
            </Col>
          ))}
        </Row>
      </Col>
    </Row>
  );
});

export const ContactListPage = memo(ContactListPageView);
