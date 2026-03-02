import React, { memo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ContactDto } from "src/types/dto/ContactDto";
import { Card, ListGroup, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { selectIsFavorite } from "src/redux/selectors/favoriteSelectors";
import { toggleFavorite } from "src/redux/actions/favoriteActions";

interface ContactCardProps {
  contact: ContactDto;
  withLink?: boolean;
}

export const ContactCard = memo<ContactCardProps>(
  ({ contact: { photo, id, name, phone, birthday, address }, withLink }) => {
    const dispatch = useDispatch();
    const isFavorite = useSelector(selectIsFavorite(id));

    const handleToggleFavorite = () => {
      dispatch(toggleFavorite(id) as any);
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
              {isFavorite ? "★ В избранном" : "☆ Добавить в избранное"}
            </Button>
          </div>
        </Card.Body>
      </Card>
    );
  },
);
