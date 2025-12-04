function Email() {
  return (
    <div className="bg-white p-4 rounded-1">
      <h4>Email</h4>
      <span className="text-muted">
        Your current Primary email address is{" "}
        <span className="text-primary">dashprops@example.com</span>
      </span>
      <div className="d-flex  justify-content-between mt-5">
        <label for="Email">New email address</label>
        <div className="d-flex flex-wrap  w-75 ">
          <input
            type="text"
            name="Email"
            id="Email"
            placeholder="Enter your email address"
            className=" w-100 border-1 p-2 rounded "
          />
          <button className="btn btn-primary mt-2">Save Changes</button>
        </div>
      </div>
    </div>
  );
}

export default Email;
