import style from "./Account.module.css";
import { Container, Row, Col } from "react-bootstrap";
import SideMenu from "../../components/sideMenu/SideMenu";
import { useContext } from "react";
import DataContext from "../../context/data";
import logo from "../../assets/images/logo.png";
import Search from "../../components/search/Search";
import General from "../../components/General/General";
import Email from "../../components/email/Email";
import ChangePass from "../../components/PassChange/ChangePass";
import Prefrence from "../../components/Prefrence/Prefrence";
import Session from "../../components/session/Session";
import Notification from "../../components/Notification/Notification";
import SocialMedia from "../../components/socialMedia/SocialMedia";
import SocialAccount from "../../components/SocialAccount/SocialAccount";
import DangerZone from "../../components/dangerzone/DangerZone";
function Account() {
  const data = useContext(DataContext);
  return (
    <div className={style.page}>
      <div className={style.sideNav}>
        <img src={logo} alt="logo" className="mx-2" />
        {data.map((m) => (
          <Container key={m.id}>
            <Row>
              <Col>
                <SideMenu
                  drop={m.drop}
                  icon={m.icon}
                  list={m.list}
                  header={m.header}
                  id={m.id}
                />
              </Col>
            </Row>
          </Container>
        ))}
      </div>
      <div className={style.holeDash}>
        <div>
          <Search />
        </div>
        <div className="mt-4 d-flex align-items-center justify-content-between">
          <h4>Account</h4>
          <button className="btn btn-primary">My Profile</button>
        </div>
        <hr />
        <div className="w-75 ms-auto">
          <General />
        </div>
        <div className="w-75 ms-auto mt-5">
          <Email />
        </div>
        <div className="w-75 ms-auto mt-5">
          <ChangePass />
        </div>
        <div className="w-75 ms-auto mt-5">
          <Prefrence />
        </div>
        <div className="w-75 ms-auto mt-5">
          <Session />
        </div>
        <div className="w-75 ms-auto mt-5">
          <Notification />
        </div>
        <div className="w-75 ms-auto mt-5">
          <SocialMedia />
        </div>
        <div className="w-75 ms-auto mt-5">
          <SocialAccount />
        </div>
        <div className="w-75 ms-auto mt-5">
          <DangerZone />
        </div>
        <div className="mt-3"></div>
      </div>
    </div>
  );
}

export default Account;
