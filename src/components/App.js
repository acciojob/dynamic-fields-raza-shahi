import { useState } from "react";
import React from "react";
import "./../styles/App.css";

const App = () => {
  const [inputFields, setInputFields] = useState([{ name: "", age: "" }]);

  const handleChange = (index, event) => {
    let data = [...inputFields];
    console.log(data);
    data[index][event.target.name] = event.target.value;
    setInputFields(data);
  };

  const handleRemove = (index) => {
    let data = [...inputFields];
    data.splice(index, 1);
    setInputFields(data);
  };

  const addField = () => {
    let newField = { name: "", age: "" };
    setInputFields([...inputFields, newField]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(inputFields);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        {inputFields.map((input, index) => {
          return (
            <div key={index}>
              <input
                type="text"
                placeholder="Name"
                name="name"
                value={input.name}
                onChange={(event) => handleChange(index, event)}
              />
              <input
                type="text"
                placeholder="Age"
                name="age"
                value={input.age}
                onChange={(event) => handleChange(index, event)}
              />
              <button type="button" onClick={() => handleRemove(index)}>
                Remove
              </button>
            </div>
          );
        })}
      </form>
      <button type="button" onClick={addField}>
        Add More
      </button>
      <button type="submit" onClick={handleSubmit}>
        Submit
      </button>
    </div>
  );
};

export default App;
