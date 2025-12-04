import style from "./WhiteBox.module.css";
function WhiteBox({ title, headNumber, icon, number, color }) {
  return (
    <div className={style.box}>
      <div className="d-flex align-items-center justify-content-between">
        <div>
          <p>{title}</p>
        </div>
        <div>
          <div className={style.icon} style={{ backgroundColor: `${color}` }}>
            <i class={icon}></i>
          </div>
        </div>
      </div>
      <h2 className="fw-bold fs-1">{headNumber}</h2>
      <span className="fw-bold">{number}</span>{" "}
      <span className="text-muted">Completed</span>
    </div>
  );
}
export default WhiteBox;
