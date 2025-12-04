function ChangePass() {
  return (
    <div className="bg-white p-4 rounded-1">
      <h4>Change your password</h4>
      <span className="text-muted">
        Your current Primary email address is{" "}
        <span className="text-primary">dashprops@example.com</span>
      </span>
      <div className="d-flex align-items-center  justify-content-between mt-5">
        <label for="current">Current Password</label>
        <input
          type="text"
          className="p-2 rounded w-75 border-1"
          id="current"
          placeholder="Enter your current password"
        />
      </div>
      <div className="d-flex align-items-center  justify-content-between mt-5">
        <label for="new">New Password</label>
        <input
          type="text"
          className="p-2 rounded w-75 border-1"
          id="new"
          placeholder="Enter your new password"
        />
      </div>
      <div className="d-flex align-items-center  justify-content-between mt-5">
        <label for="Confirm">Confirm new Password</label>
        <input
          type="text"
          className="p-2 rounded w-75 border-1"
          id="Confirm"
          placeholder="Confirm your password"
        />
      </div>
      <div className="mx-auto mt-5">
        <h6>Password requirements:</h6>
        <span className="text-muted">
          Ensure that these requirements are met:
        </span>
        <ul className="text-muted">
          <li>Minimum 8 characters long - the more, the better</li>
          <li>At least one lowercase character</li>
          <li>At least one lowercase character</li>
          <li>At least one number, symbol, or whitespace character</li>
        </ul>
        <button className="btn btn-primary mt-2">Save Changes</button>
      </div>
    </div>
  );
}

export default ChangePass;
