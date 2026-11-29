import { useEffect, useState } from "react";
import io from "socket.io-client";
import { v4 as uuidv4 } from "uuid";
import "./App.css";
const socket = io("localhost:3000");

function App() {
  const [formInputs, setFormInputs] = useState({});

  const [crudData, setCrudData] = useState([]);

  const [isEdit, setIsEdit] = useState(false);

  const handleInput = (event) => {
    const { name, value } = event.target;

    let obj = { [name]: value };

    setFormInputs((prev) => ({ ...prev, ...obj }));
  };

  const handleSubmit = () => {
    // console.log(formInputs);

    socket.emit("data", { ...formInputs, id: uuidv4() });
    socket.on("crudData", (response) => {
      setCrudData(response);
    });
    setFormInputs({
      name: "",
      age: "",
      phone: "",
    });
  };

  const getEditData = (data) => {
    setFormInputs(data);
    setIsEdit(true);
  };

  const handleEdit = () => {
    // console.log(formInputs);

    socket.emit("editData", formInputs);

    setFormInputs({
      name: "",
      age: "",
      phone: "",
    });
    setIsEdit(false);
  };

  const handleDelete = (id) => {
    socket.emit("deleteData", id);
  };

  useEffect(() => {
    socket.on("crudData", (response) => {
      setCrudData(response);
    });

    return () => {
      // socket.off("crudData");
      socket.on("disconnect");
    };
  }, []);

  return (
    <>
      <h1 className="title-header">CRUD Operations</h1>

      <div className="form-field">
        <input
          onChange={handleInput}
          name="name"
          className="input-field"
          placeholder="Enter your Name"
          value={formInputs.name}
        />

        <input
          onChange={handleInput}
          name="age"
          className="input-field"
          placeholder="Enter your Age"
          value={formInputs.age}
        />

        <input
          onChange={handleInput}
          name="phone"
          className="input-field"
          placeholder="Enter your phone number"
          value={formInputs.phone}
        />

        <button onClick={isEdit ? handleEdit : handleSubmit}>
          {isEdit ? "Edit " : "Add "}Data
        </button>
      </div>

      <table>
        <tbody>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Phone Number</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
          {crudData.map((data) => (
            <>
              <tr>
                <td>{data.name}</td>
                <td>{data?.age}</td>
                <td>{data?.phone}</td>
                <td>
                  <button onClick={() => getEditData(data)}>Edit</button>
                </td>
                <td>
                  <button onClick={() => handleDelete(data?.id)}>Delete</button>
                </td>
              </tr>
            </>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default App;
