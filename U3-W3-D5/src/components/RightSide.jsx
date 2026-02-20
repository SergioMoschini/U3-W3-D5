import { IoIosRadio } from "react-icons/io";
import { IoHomeOutline } from "react-icons/io5";
import { PiSquaresFourLight } from "react-icons/pi";
import { Col } from "react-bootstrap";
import { Row } from "react-bootstrap";
import { Container } from "react-bootstrap";
import AppleLogo from "./AppleLogo";
function RightSide() {
  return (
    <>
      <Container fluid className="vh-100 backgroundnav p-3">
        <Row className="">
          <Col xs={12} className="mb-5 mt-0">
            <AppleLogo className="text-light" />
          </Col>

          <Col xs={12} className="d-flex align-content-center mb-2 p-1 text-light">
            <IoHomeOutline className="icon  " />
            <p>Home</p>
          </Col>
          <Col xs={12} className="d-flex align-content-center mb-1 p-1 text-light">
            <PiSquaresFourLight className="icon " />
            <p>Novita'</p>
          </Col>
          <Col xs={12} className="d-flex align-content-center p-1 text-light">
            <IoIosRadio className="icon  " />
            <p>Radio</p>
          </Col>
        </Row>
      </Container>
    </>
  );
}

export default RightSide;
