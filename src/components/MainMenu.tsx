import React from "react";
import { Container, Nav, Navbar } from "react-bootstrap";
import { Link } from "react-router-dom";

const APP_TITLE = "\u041a\u043d\u0438\u0433\u0430 \u043a\u043e\u043d\u0442\u0430\u043a\u0442\u043e\u0432";
const GROUPS_LABEL = "\u0413\u0440\u0443\u043f\u043f\u044b";
const FAVORITES_LABEL = "\u0418\u0437\u0431\u0440\u0430\u043d\u043d\u043e\u0435";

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
