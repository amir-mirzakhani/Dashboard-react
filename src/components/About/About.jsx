import { Row, Col } from "react-bootstrap";

function About() {
  return (
    <div className='p-2 boxShadow'>
      <h4>About Me</h4>
      <div className="border-top border-muted mt-3">
        <p className="fw-bold">Bio</p>
        <p className="text-muted">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspen disse
          var ius enim in eros elementum tristique. Duis cursus, mi quis viverra
          ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat.
        </p>
        <p className="fw-bold">Position</p>
        <p className="text-muted">
          Theme designer at <span>Bootstrap</span>.
        </p>
      </div>
      <Row>
        <Col md={6}>
          <p className="fw-bold">PHONE</p>
          <p className="text-muted">+32112345689</p>
        </Col>
        <Col md={6}>
          <p className="fw-bold">Date Of Birthday</p>
          <p className="text-muted">1.1.2006 </p>
        </Col>
        <Col md={6}>
          <p className="fw-bold">Email</p>
          <p className="text-muted">dashprops@gmail.com</p>
        </Col>
        <Col md={6}>
          <p className="fw-bold">Location</p>
          <p className="text-muted">Astriya</p>
        </Col>
      </Row>
    </div>
  );
}

export default About;
