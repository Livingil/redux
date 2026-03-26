import { memo, useEffect } from "react";
import { observer } from "mobx-react-lite";
import { Col, Row } from "react-bootstrap";
import { GroupContactsCard } from "src/components/GroupContactsCard";
import { RequestState } from "src/components/RequestState";
import { useDirectoryStore } from "src/stores/StoreProvider";
import { GroupContactsDto } from "src/types/dto/GroupContactsDto";

const GroupListPageView = observer(() => {
  const directoryStore = useDirectoryStore();

  useEffect(() => {
    void directoryStore.loadGroups();
  }, [directoryStore]);

  if (directoryStore.isGroupsPending || directoryStore.groupsError) {
    return (
      <RequestState
        isPending={directoryStore.isGroupsPending}
        errorMessage={directoryStore.groupsError}
      />
    );
  }

  return (
    <Row xxl={4}>
      {directoryStore.groups.map((groupContacts: GroupContactsDto) => (
        <Col key={groupContacts.id}>
          <GroupContactsCard groupContacts={groupContacts} withLink />
        </Col>
      ))}
    </Row>
  );
});

export const GroupListPage = memo(GroupListPageView);
