import React from "react";

function Preference() {
  return (
    <div className="bg-white p-4 rounded-1">
      <h4>Preferences</h4>
      <span className="text-muted">
        Preferences settings affect your view of the entire application.
      </span>
      <div className="d-flex justify-content-between align-items-center mt-4">
        <label htmlFor="Language">Language</label>
        <select name="Language" className="w-75 p-2 rounded" id="Language">
          <option value="English">English</option>
        </select>
      </div>
      <div className="d-flex justify-content-between align-items-center mt-4">
        <label htmlFor="Time">Time zone</label>
        <select name="Time" className="w-75 p-2 rounded" id="Time">
          <option value="GMT">GMT +63</option>
        </select>
      </div>
      <div className="d-flex justify-content-between align-items-center mt-4">
        <label htmlFor="Date">Date Format</label>
        <select name="Date" className="w-75 p-2 rounded" id="Date">
          <option value="No Preference">No Preference</option>
        </select>
      </div>
      <div className="d-flex align-items-center justify-content-between mt-4">
        <label htmlFor="Default">Default</label>
        <form className="w-75">
          <input
            type="radio"
            id="Default"
            name="fav_language"
            className="me-2"
            value="on"
          />
          <label htmlFor="Default">On</label>
          <input
            type="radio"
            id="Default"
            name="fav_language"
            className="mx-2"
            value="Off"
          />
          <label htmlFor="Default">Off</label>
        </form>
      </div>
      <div className="d-flex justify-content-between mt-3">
        <label htmlFor="Choose">Choose option default</label>
        <form className="w-75">
          <input type="checkbox" id="Choose" className="me-2" />
          <label htmlFor="Choose">Tell Me</label>
          <br />
          <input type="checkbox" id="Choose" className="me-2" />
          <label htmlFor="Choose">Open e-mail</label>
          <br />
          <input type="checkbox" id="Choose" className="me-2" />
          <label htmlFor="Choose">Show default</label>
          <br />
          <button className="btn btn-primary mt-3">Save Changes</button>
        </form>
      </div>
    </div>
  );
}

export default Preference;
