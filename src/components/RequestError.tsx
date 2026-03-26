import { memo } from "react";
import { Alert } from "react-bootstrap";

interface RequestErrorProps {
  message?: string;
}

export const RequestError = memo<RequestErrorProps>(({ message }) => {
  return <Alert variant="danger">{message || "Не удалось загрузить данные"}</Alert>;
});
