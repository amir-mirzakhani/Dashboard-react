import { Link } from "react-router-dom";
import Found from "../../assets/images/404.png";
function NotFound() {
  return (
    <div className="mt-5 mx-auto text-center p-3">
      <img src={Found} />
      <h4>Oops! the page not found.</h4>
      <p className="text-muted">
        Or simply leverage the expertise of our consultation team.
      </p>
      <button className="btn btn-primary">
        <Link to="/" className="text-white">
          Go Home
        </Link>
      </button>
    </div>
  );
}

export default NotFound;
