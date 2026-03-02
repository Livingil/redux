import React, { memo, useState } from "react";
import { useSelector } from "react-redux";
import { Col, Row, Spinner } from "react-bootstrap";
import { ContactCard } from "src/components/ContactCard";
import { FilterForm, FilterFormValues } from "src/components/FilterForm";
import {
  selectFilteredContacts,
  selectContactsLoading,
} from "src/redux/selectors/contactSelectors";
import { selectGroups } from "src/redux/selectors/groupSelectors";
import { ContactDto } from "src/types/dto/ContactDto";

export const ContactListPage = memo(() => {
  const [filterValues, setFilterValues] = useState<Partial<FilterFormValues>>(
    {},
  );

  const contacts = useSelector(
    selectFilteredContacts(filterValues.name, filterValues.groupId),
  );
  const groups = useSelector(selectGroups);
  const loading = useSelector(selectContactsLoading);

  const onSubmit = (fv: Partial<FilterFormValues>) => {
    setFilterValues(fv);
  };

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
          {contacts.map((contact: ContactDto) => (
            <Col key={contact.id}>
              <ContactCard contact={contact} withLink />
            </Col>
          ))}
        </Row>
      </Col>
    </Row>
  );
});
