import { memo } from "react";
import { observer } from "mobx-react-lite";
import { Button, Card, ListGroup } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useFavoritesStore } from "src/stores/StoreProvider";
import { ContactDto } from "src/types/dto/ContactDto";

const IN_FAVORITES_LABEL = "★ В избранном";
const ADD_TO_FAVORITES_LABEL = "☆ Добавить в избранное";

interface ContactCardProps {
  contact: ContactDto;
  withLink?: boolean;
}

const ContactCardView = observer<ContactCardProps>(
  ({ contact: { photo, id, name, phone, birthday, address }, withLink }) => {
    const favoritesStore = useFavoritesStore();
    const isFavorite = favoritesStore.isFavorite(id);

    const handleToggleFavorite = () => {
      favoritesStore.toggleFavorite(id);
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

export const ContactCard = memo(ContactCardView);
