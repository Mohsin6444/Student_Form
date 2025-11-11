import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../assests/css/table.css";
import search from "../../assests/images/search.png";
import editicon from "../../assests/images/edit.png";
import deleteicon from "../../assests/images/delete.png";
import add from "../../assests/images/add.png";


export default function Tablepage() {
  const navigate = useNavigate();
  const [tabelval, setTableval] = useState([]);
  const [searchval, setSearch] = useState("");
  useEffect(() => {
    const storedval = JSON.parse(localStorage.getItem("formval")) || [];
    setTableval(storedval);
  }, []);

  const filteredData = tabelval.filter((item) =>
    item.name.toLowerCase().startsWith(searchval.toLowerCase()) ||
    item.dob.toLowerCase().startsWith(searchval.toLowerCase()) ||
    item.email.toLowerCase().startsWith(searchval.toLowerCase()) ||
    item.age.toString().toLowerCase().startsWith(searchval.toLowerCase()) ||
    item.pincode.toLowerCase().startsWith(searchval.toLowerCase()) ||
    item.gender.toLowerCase().startsWith(searchval.toLowerCase()) ||
    item.city.toLowerCase().startsWith(searchval.toLowerCase()) ||
    item.country.toLowerCase().startsWith(searchval.toLowerCase()) ||
    item.state.toLowerCase().startsWith(searchval.toLowerCase()) ||
    item.language.join(", ").toLowerCase().startsWith(searchval.toLowerCase())
  );

  const onEdit = (index) => {
    const data = JSON.parse(localStorage.getItem("formval"));
    const selected = data[index];
    navigate("/", { state: { formData: selected, editIndex: index } });
  };
  const onDelete = (index) => {
    const data = JSON.parse(localStorage.getItem("formval"));
    data.splice(index, 1);
    localStorage.setItem("formval", JSON.stringify(data));
    setTableval(data);
  };
  const onadd = () => {
    navigate("/");
  };

  return (
    <div className="form-table">
      <div className="table-top">
        <h2>
          Table Data : <span>Value Display above 18 age</span>{" "}
        </h2>
        <div className="search-bar">
          <input
            type="text"
            id="serch"
            className="search"
            placeholder="Search"
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="search-img">
            <img src={search} alt="searchbar" />
          </div>
          <div className="add">
            <a className="add" onClick={() => onadd()}>
              {" "}
              <img src={add} alt="add " />{" "}
            </a>
          </div>
        </div>
      </div>

      {tabelval.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>DateofBirth</th>
              <th>FatherName</th>
              <th>Age</th>
              <th>Email Address</th>
              <th>Address</th>
              <th>Country</th>
              <th>State</th>
              <th>City</th>
              <th>Pincode</th>
              <th>Language</th>
              <th>Gender</th>
              <th>Modify</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((item, index) => {
              if (item.age < 18) {
                return null;
              }
              return (  
                <tr className="tablebody">
                  <td>{item.name || "-"}</td>
                  <td>{item.dob || "-"}</td>
                  <td>{item.father || "-"}</td>
                  <td>{item.age || "-"}</td>
                  <td>{item.email || "-"}</td>
                  <td>{item.address || "-"}</td>
                  <td>{item.country || "-"}</td>
                  <td>{item.state || "-"}</td>
                  <td>{item.city || "-"}</td>
                  <td>{item.pincode || "-"}</td>
                  <td>{item.language.join(", ") || "-"}</td>
                  <td>{item.gender || "-"}</td>
                  <td className="modify">
                    <a className="btn-edit" onClick={() => onEdit(index)}>
                      {" "}
                      <img src={editicon} className="edit" />{" "}
                    </a>
                    <a className="btn-delete" onClick={() => onDelete(index)}>
                      {" "}
                      <img src={deleteicon} className="delete" />{" "}
                    </a>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
      
    </div>
  );
}
