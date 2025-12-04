import { useState } from "react";
import style from "./Person.module.css";

function Person() {
  const [activeLink, setActiveLink] = useState(null);

  const handleActive = (link) => {
    setActiveLink(link);
  };

  return (
    <>
      <div className={style.background}>
        <div className={style.cover}>
          <img
            src="https://randomuser.me/api/portraits/women/83.jpg"
            className="rounded-circle"
            alt="Profile"
          />
          <button className="btn bg-white rounded m-2">
            <i className="bi bi-pencil-square"></i>
          </button>
        </div>
      </div>
      <div className={style.between}>
        <div className={style.text}>
          <div className="d-flex align-items-center justify-content-between w-100">
            <h4>jusi chuan</h4>
            <button className="btn btn-outline-primary p-2">
              Edit Profile
            </button>
          </div>
          <p>muted</p>
        </div>
        <br />
        <br />
        <br />
        <br />
        <div className="border-top border-2">
          <nav className="nav">
            <a
              className={`nav-link ${
                activeLink === "overview" ? style.active : style.navLink
              }`}
              aria-current="page"
              href="#"
              onClick={() => handleActive("overview")}
            >
              Overview
            </a>
            <a
              className={`nav-link ${
                activeLink === "projects" ? style.active : style.navLink
              }`}
              href="#"
              onClick={() => handleActive("projects")}
            >
              Projects
            </a>
            <a
              className={`nav-link ${
                activeLink === "files" ? style.active : style.navLink
              }`}
              href="#"
              onClick={() => handleActive("files")}
            >
              Files
            </a>
            <a
              className={`nav-link ${
                activeLink === "teams" ? style.active : style.navLink
              }`}
              href="#"
              onClick={() => handleActive("teams")}
            >
              Teams
            </a>
            <a
              className={`nav-link ${
                activeLink === "followers" ? style.active : style.navLink
              }`}
              href="#"
              onClick={() => handleActive("followers")}
            >
              Followers
            </a>
            <a
              className={`nav-link ${
                activeLink === "activity" ? style.active : style.navLink
              }`}
              href="#"
              onClick={() => handleActive("activity")}
            >
              Activity
            </a>
          </nav>
        </div>
      </div>
    </>
  );
}

export default Person;
