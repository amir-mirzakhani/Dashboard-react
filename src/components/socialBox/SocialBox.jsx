function SocialBox({image , title}) {
  return (
    <div className="mt-5 d-flex align-items-center justify-content-between">
      <div className="d-flex align-items-center ">
        <img src={image} width={"40px"} height={"40px"} alt="" />
        <div className="ms-2">
          <h5 className="fw-bold m-0">{title}</h5>
          <span className="text-muted">Login with {title}</span>
        </div>
      </div>
      <div>
        <button className="btn btn-primary">Connect</button>
      </div>
    </div>
  );
}

export default SocialBox;
