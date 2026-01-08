import React, { useState } from "react";
import { Container, Button, Row, Col, Card, Modal, Nav } from "react-bootstrap";
import NavbarComponent from "./NavbarComponent"; // Import the dedicated Navbar

const Home = () => {
  const [showMenuModal, setShowMenuModal] = useState(false);

  const handleShowMenu = () => setShowMenuModal(true);
  const handleCloseMenu = () => setShowMenuModal(false);

  return (
    <>
      {/* Navbar from NavbarComponent */}
      <NavbarComponent />

      {/* Hero Section */}
      <div className="hero-section bg-primary text-white text-center py-5" style={{ marginTop: "56px" }}>
        <Container>
          <h2 className="display-6 fs-3">Manage Your Finances with Ease</h2>
          <p className="lead fs-6">Track expenses, analyze spending, and file taxes effortlessly.</p>
          <Button
            variant="light"
            size="md"
            className="mt-2 shadow-lg"
            onClick={handleShowMenu}
          >
            Get Started
          </Button>
        </Container>
      </div>

      {/* Features Section */}
      <Container id="features" className="py-5">
        <h3 className="text-center mb-4">Key Features</h3>
        <Row className="g-4">
          <Col md={4}>
            <Card className="shadow">
              <Card.Body>
                <Card.Title>Automated Expense Tracking</Card.Title>
                <Card.Text>
                  Categorize and monitor your expenses effortlessly.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="shadow">
              <Card.Body>
                <Card.Title>Financial Insights</Card.Title>
                <Card.Text>
                  Get real-time reports and spending analytics.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="shadow">
              <Card.Body>
                <Card.Title>Tax Filing Assistance</Card.Title>
                <Card.Text>
                  Calculate tax deductions and ensure compliance.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          {/* Additional Feature Cards */}
          <Col md={4}>
            <Card className="shadow">
              <Card.Body>
                <Card.Title>Budget Planning</Card.Title>
                <Card.Text>
                  Set and manage your budgets to achieve financial goals.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="shadow">
              <Card.Body>
                <Card.Title>Investment Tracking</Card.Title>
                <Card.Text>
                  Monitor your investments and analyze portfolio performance.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Menu Modal that opens when Get Started is clicked */}
      <Modal show={showMenuModal} onHide={handleCloseMenu} centered>
        <Modal.Header closeButton>
          <Modal.Title>Choose</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Nav className="flex-column">
            <Nav.Link onClick={handleCloseMenu} href="/expenses">
              Expenses
            </Nav.Link>
            <Nav.Link onClick={handleCloseMenu} href="/reports">
              Reports
            </Nav.Link>
            <Nav.Link onClick={handleCloseMenu} href="/tax">
              Tax Filing
            </Nav.Link>
            <Nav.Link onClick={handleCloseMenu} href="#contact">
              Contact
            </Nav.Link>
          </Nav>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default Home;
