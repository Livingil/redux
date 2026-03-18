import React, { memo, useMemo, useState } from "react";
import { Col, Row, Spinner } from "react-bootstrap";
import { ContactCard } from "src/components/ContactCard";
import { FilterForm, FilterFormValues } from "src/components/FilterForm";
import { useGetContactsQuery, useGetGroupsQuery } from "src/redux/api/directoryApi";
import { ContactDto } from "src/types/dto/ContactDto";

export const ContactListPage = memo(() => {
  const [filterValues, setFilterValues] = useState<Partial<FilterFormValues>>(
    {},
  );

  const { data: contacts = [], isLoading: isContactsLoading } =
    useGetContactsQuery();
  const { data: groups = [], isLoading: isGroupsLoading } = useGetGroupsQuery();

  const filteredContacts = useMemo(() => {
    let filtered = contacts;

    if (filterValues.name) {
      const lowerName = filterValues.name.toLowerCase();
      filtered = filtered.filter(({ name }) =>
        name.toLowerCase().includes(lowerName),
      );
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

  if (isContactsLoading || isGroupsLoading) {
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
