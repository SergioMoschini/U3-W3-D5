//import { useState } from "react";
import RightSide from "./components/RightSide";
import "./App.css";
import { BrowserRouter } from "react-router-dom";
import { Col } from "react-bootstrap";
import { Row } from "react-bootstrap";
import { Container } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import AppleNavbar from "./components/AppleNavbar";
import NewMusic from "./components/NewMusic";
import NewRadio from "./components/NewRadio";
import NewReleases from "./components/NewReleases";
import Footer from "./components/MyFooter";
import Explore from "./components/Explore";
function App() {
  return (
    <>
      <Container fluid className="p-0 mainbg">
        <Row>
          <Col md={3} lg={2} className="px-0 mt-2 pt-1 d-none d-md-flex">
            <RightSide></RightSide>
          </Col>

          <Col md={9} lg={10} className="p-0">
            <Row>
              <Col lg={12} className="backgroundnavbar px-0 mt-2 pt-1">
                <AppleNavbar />
              </Col>
              <Row className="scrollable">
                <Col lg={12} className="p-5">
                  <NewMusic />
                </Col>

                <Col lg={12} className="p-4 ">
                  <NewRadio />
                </Col>
                <Col className="ms-5 mb-4 "></Col>
                <Col lg={12} className="p-0">
                  <NewReleases />
                </Col>
                <Col xs={12}>
                  <Explore></Explore>
                </Col>

                <Col xs={12}>
                  <Footer></Footer>
                </Col>
              </Row>
            </Row>
          </Col>
        </Row>
      </Container>
    </>
  );
}

export default App;
