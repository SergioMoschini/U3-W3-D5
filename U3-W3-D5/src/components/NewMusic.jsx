import { Container, Row, Col } from "react-bootstrap";

function NewMusic() {
  return (
    <Container fluid className="text-light mt-5">
      <Row className="justiy-content-between">
        <Col lg={12}>
          <h2>Novità</h2>
        </Col>
        <hr className="mb-2 mt-2 text-secondary ms-3" />

        <Col lg={6} className="p-0">
          <Row>
            <Col lg={12}>
              <p className="fs-xs">NUOVA STAZIONE RADIO</p>
            </Col>
            <Col lg={12} className="mb-4 fs-m">
              <p>Rilassati, al resto pensiamo noi, Ascolta Apple Music Chill</p>
            </Col>
            <Col lg={12}>
              <img src="../src/assets/images/1a.png" alt="" className="img-fluid rounded-4" />
            </Col>
          </Row>
        </Col>
        <Col lg={6}>
          <Row>
            <Col lg={12}>
              <p className="fs-xs">NUOVA STAZIONE RADIO </p>
            </Col>
            <Col lg={12} className="mb-4 fs-m">
              <p>La nuova casa della musica latina, Ascolta Musica Uno</p>
            </Col>
            <Col lg={12} className="p-0">
              <img src="../src/assets/images/1b.png" alt="" className="img-fluid rounded-4" />
            </Col>
          </Row>
        </Col>
      </Row>
    </Container>
  );
}

export default NewMusic;
