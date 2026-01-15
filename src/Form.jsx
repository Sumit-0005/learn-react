import { useState } from "react";

export default function Form() {
  let [formData, setFormData] = useState({
    fullName: "",
    userName: "",
    password: ""
  });

  let handleInputChange = (e) => {
    setFormData((currData) => ({
        ...currData,
        [e.target.name]: e.target.value
    }));
  };

  let handleSubmit = (e) => {
    e.preventDefault();
    setFormData({
        fullName: "",
        userName: "",
        password: ""
    });
  };

  return (
    <form onSubmit={handleSubmit}>
        <label htmlFor="fullName">Full Name: </label>
        <input type="text" 
        placeholder="Enter name" 
        value={formData.fullName} 
        onChange={handleInputChange}
        id="fullName"
        name="fullName"
        />
        <br></br>
        <label htmlFor="userName">User Name: </label>
        <input type="text" 
        placeholder="Enter user name" 
        value={formData.userName} 
        onChange={handleInputChange}
        id="userName"
        name="userName"
        />
      <br></br>
      <label htmlFor="password">Password: </label>
        <input type="text" 
        placeholder="Enter password" 
        value={formData.password} 
        onChange={handleInputChange}
        id="password"
        name="password"
        />
        <br></br>
        <button type="submit">Submit</button>
    </form>
  );
}