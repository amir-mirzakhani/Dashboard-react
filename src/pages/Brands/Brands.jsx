import style from "./brand.module.css";
import FirstPhoto from "./../../assets/images/Frame1.png";
import secondPhoto from "./../../assets/images/Project1.png";
import { Col, Container, Row, Image, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
function Brands() {
  return (
    <div className={style.brandPage}>
      <Container fluid>
        <div className="p-4 text-center">
          <Button variant="warning" size="lg" className="mx-2">
            <Link to="signin">SignIn</Link>
          </Button>
          <Button variant="info" size="lg">
            <Link to="signup">Create An Account</Link>
          </Button>
          <p className="text-white my-3">
            <strong>please Sign in with this email: john@mail.com and password: changeme this is an test project</strong>
          </p>
        </div>
        <Row className="align-items-center justify-content-between">
          <Col>
            <img src={FirstPhoto} className="img-fluid ps-5 ms-5" />
          </Col>
          <Col>
            <Image src={secondPhoto} fluid />
          </Col>
        </Row>
      </Container>
    </div>
  );
}
export default Brands;
