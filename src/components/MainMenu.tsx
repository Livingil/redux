import { Container, Nav, Navbar } from "react-bootstrap";
import { Link } from "react-router-dom";

const APP_TITLE = "Книга контактов";
const GROUPS_LABEL = "Группы";
const FAVORITES_LABEL = "Избранное";

export const MainMenu = () => {
  return (
    <Navbar bg="light" expand="lg">
      <Container>
        <Navbar.Brand as={Link} to="/">
          <h1>{APP_TITLE}</h1>
        </Navbar.Brand>
        <Nav className="me-auto">
          <Nav.Link as={Link} to="/groups">
            {GROUPS_LABEL}
          </Nav.Link>
          <Nav.Link as={Link} to="/favorit">
            {FAVORITES_LABEL}
          </Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
};
