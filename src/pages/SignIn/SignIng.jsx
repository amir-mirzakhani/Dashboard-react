import { Container } from "react-bootstrap";
import blueLogo from "../../assets/images/bluelogo.svg";
import style from "./signIn.module.css";
import axios from "axios";
import { useState } from "react";
import * as UserSchema from "../../Validation/UserValidation";
import { useNavigate } from "react-router-dom";

function SignIn() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleSignIn = async (event) => {
    event.preventDefault();
    const result = await validate();

    try {
      const response = await axios.post(
        "https://api.escuelajs.co/api/v1/auth/login",
        {
          email: username,
          password: password,
        }
      );
      console.log(response.data.access_token);
      localStorage.setItem("token", response.data.access_token);
      navigate("/dashboard");
    } catch (error) {
      alert("You are not registered yet.");
    }
  };

  const validate = async () => {
    try {
      await UserSchema.validate(
        { email: username, password },
        { abortEarly: false }
      );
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

  return (
    <div className={style.Body}>
      {Object.keys(errors).length !== 0 && (
        <div className="alert alert-danger">
          <ul>
            {Object.values(errors).map((error, index) => (
              <li key={index}>{error}</li>
            ))}
          </ul>
        </div>
      )}
      <div className={style.container}>
        <Container>
          <img src={blueLogo} alt="" />
          <p className="my-2 muted">Please enter your user information.</p>
          <form className={style.form}>
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              className={style.input}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              className={style.input}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <input type="checkbox" /> <span>Remember Me</span>
          </form>
          <button
            className="btn btn-primary w-100 my-2 fw-bold p-2"
            onClick={handleSignIn}
          >
            Sign in
          </button>
          <div className="d-flex align-items-center justify-content-between mt-3">
            <h6 className="text-primary pointer">Create An Account</h6>
            <h6 className="fw-normal pointer">Forgot Password</h6>
          </div>
        </Container>
      </div>
    </div>
  );
}

export default SignIn;
