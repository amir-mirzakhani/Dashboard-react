import React from "react";
import SideMenu from "../../components/sideMenu/SideMenu";
import logo from "./../../assets/images/logo.png";
import style from "./Dashboard.module.css";
import { useState } from "react";
import { Container, Row, Col } from "react-bootstrap"; // Added imports for Container, Row, and Col
import WhiteBox from "../../components/whtieDashBox/WhiteBox";
import ActivityTable from "../../components/activityTable/ActivityTable";
import task from "../../assets/images/row.png";
import Search from "../../components/search/Search";
import { useContext } from "react";
import DataContext from "../../context/data";
function Dashboard() {
  const data = useContext(DataContext);

  return (
    <>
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
        <div className="py-2 px-4">
          <Search />
        </div>
        <div className={style.section2}>
          <Container fluid>
            <div className="d-flex align-items-center justify-content-between p-4 text-white">
              <div>
                <h3>Projects</h3>
              </div>
              <div>
                <button
                  className="btn"
                  style={{ backgroundColor: "white", color: "#624BFF" }}
                >
                  Create New Project
                </button>
              </div>
            </div>
            <div>
              <Container>
                <Row>
                  <Col>
                    <WhiteBox
                      title={"Projects"}
                      headNumber={18}
                      number={2}
                      icon={"bi bi-suitcase-lg"}
                      color={"#E0DCFE"}
                    />
                  </Col>
                  <Col>
                    <WhiteBox
                      title={"Active Task"}
                      headNumber={132}
                      number={28}
                      icon={"bi bi-list-task"}
                      color={"#E7FAFE"}
                    />
                  </Col>
                  <Col>
                    <WhiteBox
                      title={"Teams"}
                      headNumber={12}
                      number={1}
                      icon={"bi bi-people-fill"}
                      color={"#FBEBEC"}
                    />
                  </Col>
                  <Col>
                    <WhiteBox
                      title={"Productivity"}
                      headNumber={"76%"}
                      number={"5%"}
                      icon={"bi bi-bullseye"}
                      color={"#EAF6EC"}
                    />
                  </Col>
                </Row>
              </Container>
            </div>
          </Container>
        </div>
        <div className={style.tableContainer}>
          <ActivityTable />
        </div>
        <div className="mt-5">
          <Container>
            <Row>
              <Col>
                <img src={task} alt="" />
              </Col>
            </Row>
          </Container>
        </div>
      </div>
    </>
  );
}

export default Dashboard;
