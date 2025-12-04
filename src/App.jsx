import React, { useState } from "react";
import "./App.css";
import Brands from "./pages/Brands/Brands";
import { Link, Route, Routes } from "react-router-dom";
import Dashboard from "./pages/Dashboard/Dashboard";
import SignIn from "./pages/SignIn/SignIng";
import SignUp from "./pages/SignUp.jsx/SignUp";
import ResetPass from "./pages/ResetPass/ResetPass";
import Profile from "./pages/Profile/Profile";
import DataContext from "./context/data";
import NotFound from "./pages/Error/NotFound";
import Account from "./pages/Account/Account";
function App() {
  const [dataMenu, setDataMenu] = useState([
    {
      id: 1,
      header: "",
      drop: "Dashboard",
      icon: "bi bi-house-door",
      list: [
        <li style={{ background: "none" }}>
          <Link to="/dashboard">Projects</Link>
        </li>,
      ],
    },
    {
      id: 2,
      header: "Layouts & Pages",
      drop: "Pages",
      icon: "bi bi-house-layers",
      list: [
        <li style={{ background: "none", padding: "5px 0" }}>
          <Link to="/profile">Profile</Link>
        </li>,
        <li style={{ background: "none", padding: "5px 0" }}>
          <Link to="/account">Account</Link>
        </li>,
        <li style={{ background: "none", padding: "5px 0" }}>
          <Link to="">Invoice</Link>
        </li>,
      ],
    },
    {
      id: 3,
      drop: "Authentication",
      icon: "bi bi-lock",
    },
    {
      id: 4,
      drop: "Layouts",
      icon: "bi bi-columns",
    },
    {
      id: 5,
      header: "UI Components",
      drop: "Cards",
      icon: "bi bi-layers",
      list: [
        <li style={{ background: "none", padding: "5px 0" }}>
          <a href="#">Profile</a>
        </li>,
        <li style={{ background: "none", padding: "5px 0" }}>
          <a href="#">Account</a>
        </li>,
        <li style={{ background: "none", padding: "5px 0" }}>
          <a href="#">Invoice</a>
        </li>,
      ],
    },
    {
      id: 6,
      drop: "Tables",
      icon: "bi bi-table",
      list: [
        <li style={{ background: "none", padding: "5px 0" }}>
          <a href="#">Profile</a>
        </li>,
        <li style={{ background: "none", padding: "5px 0" }}>
          <a href="#">Account</a>
        </li>,
        <li style={{ background: "none", padding: "5px 0" }}>
          <a href="#">Invoice</a>
        </li>,
      ],
    },
    {
      id: 7,
      drop: "Components",
      icon: "bi bi-layers",
      list: [
        <li style={{ background: "none", padding: "5px 0" }}>
          <a href="#">Profile</a>
        </li>,
        <li style={{ background: "none", padding: "5px 0" }}>
          <a href="#">Account</a>
        </li>,
        <li style={{ background: "none", padding: "5px 0" }}>
          <a href="#">Invoice</a>
        </li>,
      ],
    },
    {
      id: 8,
      drop: "Tables",
      icon: "bi bi-layers",
      list: [
        <li style={{ background: "none", padding: "5px 0" }}>
          <a href="#">Profile</a>
        </li>,
        <li style={{ background: "none", padding: "5px 0" }}>
          <a href="#">Account</a>
        </li>,
        <li style={{ background: "none", padding: "5px 0" }}>
          <a href="#">Invoice</a>
        </li>,
      ],
    },
    {
      id: 9,
      drop: "Utilities",
      icon: "bi bi-layers",
      list: [
        <li style={{ background: "none", padding: "5px 0" }}>
          <a href="#">Profile</a>
        </li>,
        <li style={{ background: "none", padding: "5px 0" }}>
          <a href="#">Account</a>
        </li>,
        <li style={{ background: "none", padding: "5px 0" }}>
          <a href="#">Invoice</a>
        </li>,
      ],
    },
    {
      id: 10,
      drop: "Components",
      icon: "bi bi-layers",
      list: [
        <li style={{ background: "none", padding: "5px 0" }}>
          <a href="#">Profile</a>
        </li>,
        <li style={{ background: "none", padding: "5px 0" }}>
          <a href="#">Account</a>
        </li>,
        <li style={{ background: "none", padding: "5px 0" }}>
          <a href="#">Invoice</a>
        </li>,
      ],
    },
    {
      id: 11,
      drop: "Documentation",
      icon: "bi bi-house-door",
      list: [
        <li style={{ background: "none", padding: "5px 0" }}>
          <a href="#">Profile</a>
        </li>,
        <li style={{ background: "none", padding: "5px 0" }}>
          <a href="#">Account</a>
        </li>,
        <li style={{ background: "none", padding: "5px 0" }}>
          <a href="#">Invoice</a>
        </li>,
      ],
    },
  ]);

  return (
    <>
      <DataContext.Provider value={dataMenu}>
        <Routes>
          <Route path="/Dashboard-react" element={<Brands />}  />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/resetpass" element={<ResetPass />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/account" element={<Account />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </DataContext.Provider>
    </>
  );
}

export default App;
