import React from 'react'
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();

    const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };
  return (
    <div>
        <h1>Home Page</h1>
        <button onClick={() => navigate("/product")}>products</button>
        <button onClick={() => navigate("/users")}>users</button>
        <button onClick={logout}>Logout</button>
    </div>
  )
}

export default Home