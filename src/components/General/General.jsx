import React, { useState } from "react";
import union from "../../assets/images/Union.png";

function General() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [isPhotoActive, setIsPhotoActive] = useState(false);
  
  const handleRemove = () => {
    setSelectedImage(null);
    setIsPhotoActive(false);
  };

  const handleChangeImg = (e) => {
    const file = e.target.files[0];
    setSelectedImage(file);
    setIsPhotoActive(true);
  };

  return (
    <div className="bg-white p-2 rounded">
      <h3 className="fw-bold">General Settings</h3>
      <span className="text-muted">
        Your current Primary email address is{" "}
        <span className="text-primary">dashprops@example.com</span>
      </span>
      <div className="d-flex align-items-center mt-4">
        <p className="me-5 mt-3">Avatar</p>
        <div className="d-flex ms-5">
          {selectedImage && isPhotoActive ? (
            <img
              src={URL.createObjectURL(selectedImage)}
              style={{ width: "50px", height: "50px", borderRadius: "50%" }}
              alt=""
            />
          ) : (
            <img
              src={union}
              style={{ width: "50px", height: "50px", borderRadius: "50%" }}
              alt=""
            />
          )}
          <button
            className="btn btn-outline-primary mx-3"
            onClick={handleChangeImg}
          >
            Change
          </button>
          <button className="btn btn-outline-primary" onClick={handleRemove}>
            Remove
          </button>
        </div>
      </div>
      <div className="d-flex align-items-start mt-5">
        <div>
          <p className="me-5">Cover Photo</p>
        </div>
        <div className="bg-white w-75 h-50 border text-center border-2 rounded p-5">
          <label htmlFor="imageFile">
            <input
              type="file"
              accept="image/*"
              id="imageFile"
              onChange={handleChangeImg}
              hidden
            />
            <div className="coverPhoto">
              <img src={union} alt="" />
              <p>
                Drag image here. or{" "}
                <span className="text-primary fw-bold">Browse Files</span>
              </p>
            </div>
          </label>
        </div>
      </div>
      <div className="basicInformation mt-5">
        <h6>Basic Information</h6>
        <span className="text-muted">
          Update some personal information. Your address will never be publicly
          available.
        </span>
        <div className="d-flex justify-content-between mt-4 align-items-center">
          <label for="fullName">Full name</label>
          <input
            type="text"
            placeholder="First name"
            className="p-2 rounded border-1"
            id="fullName"
          />
          <input
            type="text"
            placeholder="Last name"
            className="p-2 rounded border-1"
            id="fullName"
          />
        </div>
        <div className="d-flex justify-content-between mt-4 align-items-center">
          <label for="email">Email</label>
          <input
            type="text"
            placeholder="Email"
            className="p-2 rounded border-1 w-75"
            id="email"
          />
        </div>
        <div className="d-flex justify-content-between mt-4 align-items-center">
          <label for="phone">
            phone <span className="text-muted">(optional)</span>
          </label>
          <input
            type="text"
            placeholder="phone"
            className="p-2 rounded border-1 w-75"
            id="phone"
          />
        </div>
        <div className="d-flex justify-content-between mt-4 align-items-center">
          <label for="Location">Location</label>
          <select name="Location" className="p-2 w-75" id="Location">
            <option value="select" className="text-muted" selected disabled>
              Select Country
            </option>
            <option value="volvo">Volvo</option>
            <option value="saab">Saab</option>
            <option value="mercedes">Mercedes</option>
            <option value="audi">Audi</option>
          </select>
        </div>
        <div className="d-flex flex-wrap justify-content-end mt-3 ">
          <input
            type="text"
            placeholder="City"
            className="p-2 rounded w-75 my-2 border-1"
          />
          <input
            type="text"
            placeholder="State"
            className="p-2 rounded w-75 border-1"
          />
        </div>
        <div className="d-flex justify-content-between mt-4 align-items-center">
          <label for="address">address</label>
          <input
            type="text"
            placeholder="address"
            className="p-2 rounded border-1 w-75"
            id="address"
          />
        </div>
        <div className="d-flex justify-content-between mt-4 align-items-center">
          <label for="address2">address2</label>
          <input
            type="text"
            placeholder="address2"
            className="p-2 rounded border-1 w-75"
            id="address2"
          />
        </div>
        <div className="d-flex  justify-content-between mt-3">
          <label for="zipcode">Zipcode</label>
          <div className="d-flex flex-wrap  w-75 ">
            <input
              type="text"
              name="zipcode"
              id="zipcode"
              placeholder="Zipcode"
              className=" w-100 border-1 p-2 rounded "
            />
            <button className="btn btn-primary mt-2">Save Changes</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default General;
