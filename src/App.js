import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Navbar, Container, Nav, Card, Button, Row, Col } from 'react-bootstrap';

export default function App() {
  return (
    <>
      <div className="App">
        <Navbar bg="dark" variant="dark" expand="lg">
          <Container>
            <Navbar.Brand href="#">My React-Bootstrap App</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                <Nav.Link href="#home">Home</Nav.Link>
                <Nav.Link href="#features">Features</Nav.Link>
                <Nav.Link href="#pricing">Pricing</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        <Container className="py-4">
          <h1 className="text-center mb-4">Welcome to the App</h1>
          <Row>
            <Col md={4}>
              <Card className="mb-4">
                <Card.Img variant="top" src="https://placehold.co/300x150?text=Image+1" />
                <Card.Body>
                  <Card.Title>Card One</Card.Title>
                  <Card.Text>
                    Some quick example text to build on the card title and make up the bulk of
                    the card's content.
                  </Card.Text>
                  <Button variant="primary">Go somewhere</Button>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="mb-4">
                <Card.Img variant="top" src="https://placehold.co/300x150?text=Image+2" />
                <Card.Body>
                  <Card.Title>Card Two</Card.Title>
                  <Card.Text>Some quick example text for card two.</Card.Text>
                  <Button variant="primary">Learn more</Button>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="mb-4">
                <Card.Img variant="top" src="https://placehold.co/300x150?text=Image+3" />
                <Card.Body>
                  <Card.Title>Card Three</Card.Title>
                  <Card.Text>Some quick example text for card three.</Card.Text>
                  <Button variant="primary">Details</Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
}
