import { useState } from "react";
import Accordian from "../accordian/Accordian";
function Notification() {
  const [allertShow, setAllertShow] = useState(true);
  const handelRemove = () => {
    setAllertShow(false);
  };
  return (
    <div className="bg-white rounded p-3">
      <h4>Notification for email, mobile & Slack</h4>
      <span className="text-muted">
        Select your preferences for the notification that are the most common
        for all users.
      </span>

      {allertShow ? (
        <div
          class="alert alert-warning alert-dismissible fade show mt-3"
          role="alert"
        >
          To start using Slack for personal notifications, you should first
          connect Slack.
          <button
            type="button"
            class="btn-close"
            data-bs-dismiss="alert"
            aria-label="Close"
            onClick={handelRemove}
          ></button>
        </div>
      ) : (
        ""
      )}
      <div>
        <Accordian
          title={"Activity & Conversation"}
          list={[
            <li>When a Files is shared with a team</li>,
            <li>When a Files is shared with a team</li>,
            <li>When someone comments in threads I’m following</li>,
            <li>When someone @mentions me in any comments</li>,
          ]}
        />
        <br />
        <Accordian
          title={"Project activity"}
          list={[<li>When someone adds me to a project</li>]}
        />
        <br />
        <Accordian
          title={"Team activity"}
          list={[
            <li>When a Files is shared with a team</li>,
            <li>When a Files is shared with a team</li>,
            <li>When someone comments in threads I’m following</li>,
          ]}
        />
      </div>
      <div className="mt-4 d-flex align-items-start justify-content-between p-3">
        <div className="w-50">
          <h5>When should we send you notifications?</h5>
          <select name="timeNotif" id="timeNotif" className="w-100 rounded p-2">
            <option value="null" style={{ color: "#637381" }}>
              Always
            </option>
          </select>
          <button className="btn btn-primary mt-3">Save Changes</button>
        </div>
        <div>
          <h5>Daily Digest</h5>
          <select name="timeNotif" id="timeNotif" className="w-100 rounded p-2">
            <option value="Everyday">Everyday</option>
          </select>
        </div>
        <div>
          <h5>Time</h5>
          <select name="timeNotif" id="timeNotif" className="w-100 rounded p-2">
            <option value="2PM">2PM</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default Notification;
