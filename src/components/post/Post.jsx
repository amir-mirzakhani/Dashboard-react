import { Col, Container, Row } from "react-bootstrap";
import post from "../../assets/images/blog.jpg";
import member from "../../assets/images/membertalbe.png";
function Post() {
  return (
    <div className="boxShadow p-3">
      <Container>
        <div className="d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center">
            <img
              src="https://randomuser.me/api/portraits/women/83.jpg"
              className="rounded-circle w-25 me-3"
              alt="Profile"
            />
            <div className="mt-3">
              <h6>Jitu Chauhan</h6>
              <p className="text-muted">19 minutes ago</p>
            </div>
          </div>
          <div>
            <i class="bi bi-three-dots-vertical"></i>
          </div>
        </div>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspen disse
          var ius enim in eros elementum tristique. Duis cursus, mi quis viverra
          ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat.
        </p>
        <img src={post} alt="" />
        <Row className="mt-4 ">
          <Col >
            <div>
              <i class="bi bi-suit-heart me-2"></i>
              <span className="text-muted">20 like</span>
            </div>
          </Col>
          <Col>
            <div>
              <i class="bi bi-chat-left me-2"></i>
              <span className="text-muted">12 comments</span>
            </div>
          </Col>
          <Col>
            <div>
              <i class="bi bi-share me-2"></i>
              <span className="text-muted">22 share</span>
            </div>
          </Col>
        </Row>
        <Row className="mt-4 align-items-center">
          <Col>
            <img src={member} className="me-3" />
            <span className="text-muted">You and 20 more liked this</span>
          </Col>
        </Row>
        <Row className="mt-5">
          <Col xs={4}>
            <img
              src="https://randomuser.me/api/portraits/women/83.jpg"
              className="w-25 rounded-circle"
              alt=""
            />
          </Col>
          <Col>
            <div className="d-flex align-items-center">
              <input
                type="text"
                className="p-2 border-1 rounded me-2"
                placeholder="What are your thoughts?"
              />
              <button className="btn btn-primary p-2 w-25">Send</button>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Post;
