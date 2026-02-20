import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { IoPlayBack } from "react-icons/io5";
import { IoPlayForward } from "react-icons/io5";
import { IoPlay } from "react-icons/io5";
import { IoShuffle } from "react-icons/io5";
import { IoRepeat } from "react-icons/io5";
import { IoIosMusicalNotes } from "react-icons/io";
import { IoList } from "react-icons/io5";
import { Col, Row } from "react-bootstrap";

function AppleNavbar() {
  return (
    <Navbar expand="lg" className="backgroundnavtop p-0">
      <Container fluid className="mb-2 pt-2">
        <Row className="align-content-center flex-fill ">
          <Col md={4} className=" text-center mt-2 d-none d-md-block">
            <IoShuffle className="fs-5 text-secondary me-2" />
            <IoPlayBack className="fs-4 text-secondary me-2" />
            <IoPlay className="fs-3 text-secondary me-2" />
            <IoPlayForward className="fs-4 text-secondary me-2" />
            <IoRepeat className="fs-5 text-secondary " />
          </Col>
          <Col sm={12} md={6}>
            <button className="MusicButton applemusicbg border-0 p-2 ">
              <IoIosMusicalNotes className="fs-3 Music" />
            </button>
            <button className=" border-0 AppleButton p-2">
              <img className="Apple" src="../src/assets/apple.svg" alt="" />
            </button>
          </Col>
          <Col lg={2}>
            <button variant="danger" className="btn d-flex align-items-center gap-2 px-2 px-md-3">
              <span className="fw-bold d-none d-md-inline" style={{ fontSize: "13px" }}>
                Accedi
              </span>
            </button>
          </Col>
        </Row>
      </Container>
    </Navbar>
  );
}

export default AppleNavbar;
