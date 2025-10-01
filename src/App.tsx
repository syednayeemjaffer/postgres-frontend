import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Register from "./auth/Register";
import Login from "./auth/Login";
import Home from "./component/Home";
import Product from "./component/Product";
import ProtectedRoute from "./auth/ProtectedRoute";
import Users from "./component/Users";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/home" element={<ProtectedRoute component={Home} />} />
        <Route
          path="/product"
          element={<ProtectedRoute component={Product} />}
        />
        <Route path="/users" element={<ProtectedRoute component={Users} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
