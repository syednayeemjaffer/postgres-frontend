import React from "react";
import { useNavigate } from "react-router-dom";

const Product = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div>
      <h1>Product</h1>
      <button onClick={() => navigate("/home")}>Home</button>
      <button onClick={logout}>Logout</button>
    </div>
  );
};

export default Product;
