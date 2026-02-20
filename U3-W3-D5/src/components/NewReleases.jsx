import { Component } from "react";
import { Row, Col, Container } from "react-bootstrap";

class NewReleases extends Component {
  state = {
    newSingle: [],
  };
  componentDidMount() {
    fetch("https://striveschool-api.herokuapp.com/api/deezer/search?q=lazza")
      .then((response) => {
        if (response.ok) {
          return response.json();
        }
        throw new Error();
      })
      .then((data) => {
        console.log("Dati ricevuti:", data);
        const newSong = data.data.splice(0, 10);
        console.log(data.data.splice(0, 10));
        this.setState({ newSingle: newSong });
      })
      .catch((error) => {
        console.error("Si è verificato un errore:", error);
      });
  }

  render() {
    {
      console.log(this.state);
    }
    return (
      <Row className="justify-content-around">
        <Col xs={12} className="ms-4">
          <h2 className="text-light ">New Releases</h2>
        </Col>

        {this.state.newSingle.map((news) => {
          return (
            <Col sm={3} lg={2} className="mx-2 my-3" key={news.id}>
              <div>
                <img src={news.album.cover_medium} alt="" className="img-fluid" />
              </div>
              <p className="text-light ">{news.title}</p>
              <p className="text-light ">{news.artist.name}</p>
            </Col>
          );
        })}
      </Row>
    );
  }
}

export default NewReleases;
