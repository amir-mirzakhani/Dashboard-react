import style from "./ActivityTable.module.css";
import image1 from "../../assets/images/activitytableimg1.png";
import member from "../../assets/images/membertalbe.png";
import number from "../../assets/images/numbertable.png";
function ActivityTable() {
  return (
    <div className={style.table}>
      <table class="table">
        <thead>
          <h6 className="p-2">Active Projects</h6>
          <tr className={style.tableHeader}>
            <th scope="col" className="fw-normal">
              Project Name
            </th>
            <th scope="col" className="fw-normal">
              Hours
            </th>
            <th scope="col" className="fw-normal">
              Priority
            </th>
            <th scope="col" className="fw-normal">
              Members
            </th>
            <th scope="col" className="fw-normal">
              Progress
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <img src={image1} className="me-1 border rounded shadow" alt="" />
              File Management App
            </td>
            <td>34</td>
            <td>
              <span className="badge bg-warning text-dark">Medium</span>
            </td>
            <td>
              <img src={member} alt="" />
            </td>
            <td>
              <img src={number} alt="" />
            </td>
          </tr>
          <tr>
            <td>
              <img src={image1} className="me-1 border rounded shadow" alt="" />
              File Management App
            </td>
            <td>34</td>
            <td>
              <span className="badge bg-warning text-dark">Medium</span>
            </td>
            <td>
              <img src={member} alt="" />
            </td>
            <td>
              <img src={number} alt="" />
            </td>
          </tr>
          <tr>
            <td>
              <img src={image1} className="me-1 border rounded shadow" alt="" />
              File Management App
            </td>
            <td>34</td>
            <td>
              <span className="badge bg-warning text-dark">Medium</span>
            </td>
            <td>
              <img src={member} alt="" />
            </td>
            <td>
              <img src={number} alt="" />
            </td>
          </tr>
          <tr>
            <td>
              <img src={image1} className="me-1 border rounded shadow" alt="" />
              File Management App
            </td>
            <td>34</td>
            <td>
              <span className="badge bg-warning text-dark">Medium</span>
            </td>
            <td>
              <img src={member} alt="" />
            </td>
            <td>
              <img src={number} alt="" />
            </td>
          </tr>
          <tr>
            <td>
              <img src={image1} className="me-1 border rounded shadow" alt="" />
              File Management App
            </td>
            <td>34</td>
            <td>
              <span className="badge bg-warning text-dark">Medium</span>
            </td>
            <td>
              <img src={member} alt="" />
            </td>
            <td>
              <img src={number} alt="" />
            </td>
          </tr>
        </tbody>
      </table>
      <div className="text-center text-primary pointer fw-bold"><p>View All Project</p></div>
    </div>
  );
}

export default ActivityTable;
