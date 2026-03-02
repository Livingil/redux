import React, { memo } from "react";
import { useSelector } from "react-redux";
import { Col, Row, Spinner } from "react-bootstrap";
import { GroupContactsCard } from "src/components/GroupContactsCard";
import {
  selectGroups,
  selectGroupsLoading,
} from "src/redux/selectors/groupSelectors";
import { GroupContactsDto } from "src/types/dto/GroupContactsDto";

export const GroupListPage = memo(() => {
  const groups = useSelector(selectGroups);
  const loading = useSelector(selectGroupsLoading);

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
    <Row xxl={4}>
      {groups.map((groupContacts: GroupContactsDto) => (
        <Col key={groupContacts.id}>
          <GroupContactsCard groupContacts={groupContacts} withLink />
        </Col>
      ))}
    </Row>
  );
});
