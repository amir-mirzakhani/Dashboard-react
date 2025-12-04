import React, { useState } from "react";
import style from "./signUp.module.css";
import { Container } from "react-bootstrap";
import blueLogo from "../../assets/images/bluelogo.svg";
import axios from "axios";
import * as UserSchema from "../../Validation/UserValidation";
import { useNavigate } from "react-router-dom";

function SignUp() {
  const [account, setAccount] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const navigate = useNavigate();
  const [errors, setErrors] = useState({});
  const [checkbox, setCheckbox] = useState(false);

  const createUser = async (e) => {
    e.preventDefault();
    const result = await validate();
    if (result) {
      try {
        const response = await axios.post("https://reqres.in/api/users", {
          ...account,
        });
        console.log(response);
        navigate("/dashboard");
      } catch (error) {
        console.error(error);
      }
    }
  };

  const validate = async () => {
    try {
      await UserSchema.validate(account, { abortEarly: false });
      setErrors({});
      return true;
    } catch (error) {
      const validationErrors = {};
      if (error.inner) {
        error.inner.forEach((err) => {
          validationErrors[err.path] = err.message;
        });
      }
      setErrors(validationErrors);
      return false;
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAccount((prevAccount) => ({
      ...prevAccount,
      [name]: value,
    }));
  };

  const handleCheckbox = () => {
    setCheckbox(!checkbox);
  };

  return (
    <>
      {Object.keys(errors).length !== 0 && (
        <div className="alert alert-danger">
          <ul>
            {Object.values(errors).map((error, index) => (
              <li key={index}>{error}</li>
            ))}
          </ul>
        </div>
      )}
      <div className={style.body}>
        <div className={style.container}>
          <Container>
            <img src={blueLogo} alt="" />
            <p className={`my-2 ${style.muted}`}>
              Please enter your user information.
            </p>
            <form onSubmit={createUser} className={style.form}>
              <label htmlFor="username">Username</label>
              <input
                type="text"
                id="username"
                name="username"
                className={style.input}
                value={account.username}
                onChange={handleChange}
              />
              {errors.username && (
                <p className={style.error}>{errors.username}</p>
              )}
              <label htmlFor="email">E-mail</label>
              <input
                type="email"
                id="email"
                name="email"
                className={style.input}
                value={account.email}
                onChange={handleChange}
              />
              {errors.email && <p className={style.error}>{errors.email}</p>}
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                className={style.input}
                value={account.password}
                onChange={handleChange}
              />
              {errors.password && (
                <p className={style.error}>{errors.password}</p>
              )}
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                className={style.input}
                value={account.confirmPassword}
                onChange={handleChange}
              />
              {errors.confirmPassword && (
                <p className={style.error}>{errors.confirmPassword}</p>
              )}
              <input
                type="checkbox"
                name="terms"
                id="terms"
                checked={checkbox}
                onChange={handleCheckbox}
              />
              <span>
                By creating an account, you agree to the <br />
                &nbsp;&nbsp;&nbsp;&nbsp;
                <span className="text-primary">terms and conditions.</span>
              </span>
              <button
                type="submit"
                className={`btn btn-primary w-100 my-2 fw-bold p-2 ${style.button}`}
                disabled={!checkbox}
              >
                Sign up
              </button>
            </form>

            <div
              className={`d-flex align-items-center justify-content-between mt-3 ${style.links}`}
            >
              <h6 className="text-primary pointer">Already a member? Login</h6>
              <h6 className="fw-normal pointer">Forgot Password</h6>
            </div>
          </Container>
        </div>
      </div>
    </>
  );
}

export default SignUp;
