import React, { useState } from "react";
import style from "./SideNav.module.css";
import { Link } from "react-router-dom";

function SideMenu({ drop, icon, list, header, id }) {
  const [isDropdownActive, setDropdownActive] = useState(false);
  const [isActiveBtn, setIsActiveBtn] = useState(false);

  const handleDropdown = () => {
    setDropdownActive(!isDropdownActive);
    setIsActiveBtn(!isActiveBtn);
  };

  return (
    <div className={style.holeDash}>
      <div>
        <div className={style.header}>{header}</div>
        <button
          className={`${style.dropdownBtn} ${isActiveBtn ? style.active : ""}`}
          onClick={handleDropdown}
        >
          <div>
            <i className={icon}></i> {drop}
          </div>
          {id === 11 && (
            <button className="btn btn-sm absolute badge fw-bold bage bg-warning text-dark rounded">
              New
            </button>
          )}
          <i className="bi bi-chevron-compact-down"></i>
        </button>
        {isDropdownActive && (
          <div className={style.dropdownContainer}>
            <ul>{list}</ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default SideMenu;
