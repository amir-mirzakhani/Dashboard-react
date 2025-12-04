import { Container } from "react-bootstrap";
import blueLogo from "../../assets/images/bluelogo.svg";
import style from "./ResetPass.module.css";
function ResetPass() {
  return (
    <div className={style.Body}>
      <div className={style.container}>
        <Container>
          <img src={blueLogo} alt="" />
          <p className="my-2 muted">
            Don't worry, we'll send you an email to reset your password.
          </p>
          <form className={style.form}>
            <label htmlFor="username">Username</label>
            <input type="text" id="username" className={style.input} placeholder="Placeholder" />
            <input type="checkbox" /> <span>Remember Me</span>
          </form>
          <button className="btn btn-primary w-100 my-4 p-2 fw-bold">ResetPassword</button>
          
            <h6 className=" pointer my-3 muted fw-normal">Don't have an account? <h6 className="text-primary d-inline">Sign Up</h6></h6>
            
          
        </Container>
      </div>
    </div>
  );
}

export default ResetPass;
