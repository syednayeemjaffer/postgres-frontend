import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

interface FormData {
  email: string;
  firstname: string;
  lastname: string;
  ph: string;
  password: string;
}

const Register = () => {
  const [data, setData] = useState<FormData>({
    email: "",
    firstname: "",
    lastname: "",
    ph: "",
    password: "",
  });

  const [response, setResponse] = useState<any>(null);
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:2000/api/register", data);
      setResponse(res.data.user);
      navigate("/login");
    } catch (error) {
      alert("Registration Failed");
    }
  };

  return (
    <div>
      <h1>Register</h1>
      <div id="formdiv">
        <form onSubmit={submit}>
          <input
            type="text"
            placeholder="First Name"
            name="firstname"
            value={data.firstname}
            onChange={handleChange}
          />
          <input
            type="text"
            placeholder="Last Name"
            name="lastname"
            value={data.lastname}
            onChange={handleChange}
          />
          <input
            type="text"
            placeholder="Email"
            name="email"
            value={data.email}
            onChange={handleChange}
          />
          <input
            type="number"
            placeholder="Phone Number"
            name="ph"
            value={data.ph}
            onChange={handleChange}
          />
          <input
            type="password"
            placeholder="Password"
            name="password"
            value={data.password}
            onChange={handleChange}
          />
          <button type="submit">Register</button>
        </form>
      </div>

      {response && (
        <div id="detailDiv">
          <h3>firstName: {response.firstname}</h3>
          <h3>lastName: {response.lastname}</h3>
          <h3>email: {response.email}</h3>
          <h3>ph: {response.ph}</h3>
          <h3>password: {response.password}</h3>
        </div>
      )}

      <div id="loginDiv">
        <button onClick={() => navigate("/login")}>login</button>
      </div>
    </div>
  );
};

export default Register;
