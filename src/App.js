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
                <Card.Img variant="top" src="https://s.alicdn.com/@sc04/kf/H94ac5c779177411789d8b7c053e29484L/Z6-SY2000D-Electric-Motorcycle-72V-Battery-70km-h-Small-Modified-Sports-Bike-High-Power-Men-s-Monkey-Made-in-China.png" />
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
                <Card.Img variant="top" src="https://m.media-amazon.com/images/I/61RAa7BM8vL._AC_UF1000,1000_QL80_.jpg" />
                <Card.Body>
                  <Card.Title>Card Two</Card.Title>
                  <Card.Text>Some quick example text for card two.</Card.Text>
                  <Button variant="primary">Learn more</Button>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="mb-4">
                <Card.Img variant="top" src="https://s.alicdn.com/@sc04/kf/H3f803d28b1de436fa9449171a1e54b40X/M3-Electric-Motorcycle-Sport-Bike-with-2000W-Hub-Motor.jpg" />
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
