import React from "react";
import { Container, Row, Col } from "react-bootstrap";

function Footer() {
  return (
    <footer style={{ backgroundColor: "#1d1d1f", color: "#a1a1a6" }}>
      <Container className="ms-3 me-3">
        <Row>
          <Col xs={2} className="mb-5 mt-2">
            <p>Italia/ English (UK) </p>
          </Col>
          <Col xs={12}>
            <p>Copyright @ 2024 Apple inc. Tutti i diritti riservati.</p>
          </Col>
          <Col xs={4} md={2} className="fs-footer my-3">
            Condizioni dei servizi internet
          </Col>
          <Col xs={4} md={2} className="fs-footer my-3">
            Condizioni dei servizi internet
          </Col>
          <Col xs={4} md={2} className="fs-footer my-3">
            Condizioni dei servizi internet
          </Col>
          <Col xs={4} md={2} className="fs-footer my-3">
            Condizioni dei servizi internet
          </Col>
          <Col xs={4} md={2} className="fs-footer my-3">
            Condizioni dei servizi internet
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
