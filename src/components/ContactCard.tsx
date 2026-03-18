import React, { memo } from "react";
import { Card, ListGroup, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "src/redux/hooks";
import { toggleFavorite } from "src/redux/slices/favoritesSlice";
import { ContactDto } from "src/types/dto/ContactDto";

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
              {isFavorite ? "в… Р’ РёР·Р±СЂР°РЅРЅРѕРј" : "в† Р”РѕР±Р°РІРёС‚СЊ РІ РёР·Р±СЂР°РЅРЅРѕРµ"}
            </Button>
          </div>
        </Card.Body>
      </Card>
    );
  },
);
