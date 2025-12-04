function ActiveBox({ name, work, image, icon }) {
  return (
    <div className="d-flex align-items-center justify-content-between my-3">
      <div className="d-flex">
        <img
          src={image}
          className="rounded-circle me-3"
          width="50px"
          alt={name}
        />
        <div>
          <h6>{name}</h6>
          <span className="text-muted">{work}</span>
        </div>
      </div>
      <div>
        {icon && (
          <>
            <i className="bi bi-telephone-outbound me-4"></i>
            <i className="bi bi-camera-video"></i>
          </>
        )}
      </div>
    </div>
  );
}

export default ActiveBox;
