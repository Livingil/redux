import React, { memo } from "react";
import { Button, Card, ListGroup } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "src/redux/hooks";
import { toggleFavorite } from "src/redux/slices/favoritesSlice";
import { ContactDto } from "src/types/dto/ContactDto";

const IN_FAVORITES_LABEL = "\u2605 \u0412 \u0438\u0437\u0431\u0440\u0430\u043d\u043d\u043e\u043c";
const ADD_TO_FAVORITES_LABEL = "\u2606 \u0414\u043e\u0431\u0430\u0432\u0438\u0442\u044c \u0432 \u0438\u0437\u0431\u0440\u0430\u043d\u043d\u043e\u0435";

interface ContactCardProps {
  contact: ContactDto;
  withLink?: boolean;
}

export const ContactCard = memo<ContactCardProps>(
  ({ contact: { photo, id, name, phone, birthday, address }, withLink }) => {
    const dispatch = useAppDispatch();
    const isFavorite = useAppSelector((state) =>
      state.favorites.ids.includes(id),
    );

    const handleToggleFavorite = () => {
      dispatch(toggleFavorite(id));
    };

    return (
      <Card key={id}>
        <Card.Img variant="top" src={photo} />
        <Card.Body>
          <Card.Title>
            {withLink ? <Link to={`/contact/${id}`}>{name}</Link> : name}
          </Card.Title>
          <Card.Body>
            <ListGroup>
              <ListGroup.Item>
                <Link to={`tel:${phone}`} target="_blank">
                  {phone}
                </Link>
              </ListGroup.Item>
              <ListGroup.Item>{birthday}</ListGroup.Item>
              <ListGroup.Item>{address}</ListGroup.Item>
            </ListGroup>
          </Card.Body>
          <div className="mt-3">
            <Button
              variant={isFavorite ? "warning" : "outline-warning"}
              size="sm"
              onClick={handleToggleFavorite}
              className="w-100"
            >
              {isFavorite ? IN_FAVORITES_LABEL : ADD_TO_FAVORITES_LABEL}
            </Button>
          </div>
        </Card.Body>
      </Card>
    );
  },
);
