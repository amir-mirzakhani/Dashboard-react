import box from "../../assets/images/activitytableimg1.png";
import peopleImg from "../../assets/images/membertalbe.png";

function CounterProject() {
  const projects = [];

  for (var i = 1; i <= 5; i++) {
    projects.push(
      <div
        className="d-flex align-items-center justify-content-center p-2 boxShadow"
        key={i}
      >
        <img src={box} className="me-3 border p-2 rounded" alt="" />
        <div className="mx-3">
          <span className="fw-bold">Dropbox Design System</span>
          <p className="text-muted">Project description and details about...</p>
        </div>
        <img src={peopleImg} className="mx-2" alt="" />
        <i className="bi bi-three-dots-vertical pointer"></i>
      </div>
    );
  }

  return <>{projects}</>;
}

export default CounterProject;
