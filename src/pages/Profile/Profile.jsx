import Search from "../../components/search/Search";
import SideMenu from "../../components/sideMenu/SideMenu";
import { Container, Row, Col } from "react-bootstrap";
import style from "./Profile.module.css";
import logo from "./../../assets/images/logo.png";
import { useContext } from "react";
import DataContext from "../../context/data";
import Person from "../../components/person/Person";
import About from "../../components/About/About";
import CounterProject from "../../components/ConterProject/CounterProject";
import Post from "../../components/post/Post";
import ActiveBox from "../../components/activeBox/ActiveBox";

function Profile() {
  const data = useContext(DataContext);
  const dataBox = [
    {
      id: 1,
      avatar: "https://randomuser.me/api/portraits/women/91.jpg",
      name: "Dianna Smiley",
      work: "UI / UX Designer",
      icon:true
    },
    {
      id: 2,
      avatar: "https://randomuser.me/api/portraits/women/84.jpg",
      name: "Anne Brewer",
      work: "Senior UX Designer",
      icon:true
    },
    {
      id: 3,
      avatar: "https://randomuser.me/api/portraits/men/85.jpg",
      name: "Richard Christmas",
      work: "Front-End Engineer",
      icon:true
    },
    {
      id: 4,
      avatar: "https://randomuser.me/api/portraits/men/86.jpg",
      name: "Nicholas Binder",
      work: "Content Marketing Manager",
      icon:true
    },
  ];
  const dataBox2 = [
    {
      id: 1,
      avatar: "https://randomuser.me/api/portraits/women/87.jpg",
      name: "Dianna Smiley",
      title: "Just create a new Project in Dashprops...",
      time: "2 m ago",
      icon:false
    },
    {
      id: 2,
      avatar: "https://randomuser.me/api/portraits/women/90.jpg",
      name: "Irene Hargrove",
      title: "Comment on “Bootstrap Tutorial” Says “ Hi, I m",
      time: "1 hour ago",
      icon:false
    },
    {
      id: 3,
      avatar: "https://randomuser.me/api/portraits/men/89.jpg",
      name: "Trevor Bradley",
      title: "Just share your article on Social Media..",
      time: "2 mounth ago",
      icon:false
    },
  ];

  return (
    <div>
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
        <div>
          <div className="p-5">
            <h5>Overview</h5>
            <div className={style.person}>
              <Person />
            </div>
          </div>
        </div>
        <div>
          <Container>
            <Row>
              <Col>
                <About />
              </Col>
              <Col>
                <CounterProject />
              </Col>
            </Row>
          </Container>
        </div>
        <div>
          <Container className="mt-4">
            <Row>
              <Col>
                <Post />
              </Col>
              <Col>
                <div className="boxShadow p-3">
                  <h6>My Team</h6>
                  <div className="border-top">
                    {dataBox.map((r, index) => (
                      <ActiveBox
                        key={index}
                        image={r.avatar}
                        name={r.name}
                        work={r.work}
                        icon = {r.icon}
                      />
                    ))}
                  </div>
                </div>
                <div className="boxShadow p-3 mt-4">
                  <h6>My Activity</h6>
                  <div className="border-top">
                    {dataBox2.map((r, index) => (
                      <ActiveBox
                        key={index}
                        image={r.avatar}
                        name={r.name}
                        work={r.title}
                        icon={r.icon}
                      />
                    ))}
                  </div>
                </div>
              </Col>
            </Row>
          </Container>
        </div>
      </div>
    </div>
  );
}

export default Profile;
