import React, { memo } from "react";
import { Col, Row, Spinner } from "react-bootstrap";
import { GroupContactsCard } from "src/components/GroupContactsCard";
import { useGetGroupsQuery } from "src/redux/api/directoryApi";
import { GroupContactsDto } from "src/types/dto/GroupContactsDto";

export const GroupListPage = memo(() => {
  const { data: groups = [], isLoading } = useGetGroupsQuery();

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
    <Row xxl={4}>
      {groups.map((groupContacts: GroupContactsDto) => (
        <Col key={groupContacts.id}>
          <GroupContactsCard groupContacts={groupContacts} withLink />
        </Col>
      ))}
    </Row>
  );
});
