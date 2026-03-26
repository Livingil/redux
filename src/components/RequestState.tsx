import { memo } from "react";
import { Col, Row, Spinner } from "react-bootstrap";
import { RequestError } from "src/components/RequestError";

interface RequestStateProps {
  isPending: boolean;
  errorMessage?: string | null;
}

export const RequestState = memo<RequestStateProps>(({ isPending, errorMessage }) => {
  if (isPending) {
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

  if (errorMessage) {
    return (
      <Row xxl={1}>
        <Col>
          <RequestError message={errorMessage} />
        </Col>
      </Row>
    );
  }

  return null;
});

