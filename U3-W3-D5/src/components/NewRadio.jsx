import { Container, Row, Col } from "react-bootstrap";

function NewRadio() {
  return (
    <Container fluid>
      <h2 className="text-light mb-4 ">Nuovi episodi radio </h2>

      <Row className="justify-content-between">
        <Col sm={3} lg={2} className="p-0 me-2">
          <Row>
            <Col lg={12} className="p-0">
              <img src="../src/assets/images/2a.png" className="img-fluid rounded-2" alt="" />
            </Col>
            <Col lg={12} className="p-0">
              <p className="text-light mt-2">Prologo con Abuelo</p>
            </Col>
          </Row>
        </Col>
        <Col sm={3} lg={2} className="p-0 me-2">
          <Row>
            <Col lg={12} className="p-0">
              <img src="../src/assets/images/2b.png" className="img-fluid rounded-2" alt="" />
            </Col>
            <Col lg={12} className="p-0">
              <p className="text-light mt-2">The Wanderer</p>
            </Col>
          </Row>
        </Col>
        <Col sm={3} lg={2} className="p-0 me-2">
          <Row>
            <Col lg={12} className="p-0">
              <img src="../src/assets/images/2c.png" className="img-fluid rounded-2" alt="" />
            </Col>
            <Col lg={12} className="p-0">
              <p className="text-light mt-2">Michael Bublè & Carly Pearce</p>
            </Col>
          </Row>
        </Col>
        <Col sm={3} lg={2} className="p-0 me-2">
          <Row>
            <Col lg={12} className="p-0">
              <img src="../src/assets/images/2d.png" className="img-fluid rounded-2" alt="" />
            </Col>
            <Col lg={12} className="p-0">
              <p className="text-light mt-2">Stephan Moccio: The Zane Lowe Interview</p>
            </Col>
          </Row>
        </Col>
        <Col sm={3} lg={2} className="p-0 me-2">
          <Row>
            <Col lg={12} className="p-0">
              <img src="../src/assets/images/2e.png" className="img-fluid rounded-2" alt="" />
            </Col>
            <Col lg={12} className="p-0">
              <p className="text-light mt-2">Chart Spotlight: Julia Michaels</p>
            </Col>
          </Row>
        </Col>
      </Row>
    </Container>
  );
}
export default NewRadio;
