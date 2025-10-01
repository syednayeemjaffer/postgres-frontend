import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

interface LoginData {
  email: string;
  password: string;
}
const Login = () => {
  const [data, setData] = useState<LoginData>({
    email: "",
    password: "",
  });
  const navigate = useNavigate();
  const [response, setResponse] = useState<any>({});
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const submit = async (e: React.FormEvent) => {
    try {
      e.preventDefault();
      const res = await axios.post("http://localhost:2000/api/login", data);
      console.log(res.data);
      setResponse(res.data);
      localStorage.setItem("token", res.data.token);
      navigate("/home");
    } catch (error) {
      console.log("Full error......", error);
      alert("Login Failed");
    }
  };

  return (
    <div>
      <h1>Login</h1>
      <div id="formdiv">
        <form onSubmit={submit}>
          <input
            type="text"
            placeholder="email"
            name="email"
            value={data.email}
            onChange={handleChange}
          />
          <input
            type="password"
            placeholder="password"
            name="password"
            value={data.password}
            onChange={handleChange}
          />
          <button type="submit">login</button>
        </form>
      </div>
      <div id="tokenDiv">
        <h3>token: {response.token}</h3>
      </div>
      <div id="regDiv">
        <button onClick={() => navigate("/register")}>register</button>
      </div>
    </div>
  );
};

export default Login;
