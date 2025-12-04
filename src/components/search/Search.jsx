import style from "./Search.module.css";
import { Container , Row , Col } from "react-bootstrap";
function Search() {
  return (
    <div>
      <Container fluid>
        <Row className="justify-content-center align-items-center">
          <Col>
            <input
              type="search"
              className="border border-dark rounded p-2 w-50"
              placeholder="Search"
            />
          </Col>
          <Col dir="rtl">
            <img
              src="https://randomuser.me/api/portraits/women/83.jpg"
              className=" rounded-circle ms-2"
              width="50px"
              height="50px"
              
            />
            <div class={style.notification}>
              <span class={style.notificationNumber}>3</span>
              <span class={style.notificationText}>
                <i class="bi bi-bell"></i>
              </span>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Search;
