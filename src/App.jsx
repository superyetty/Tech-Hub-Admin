import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import "./App.css";
import Overview from "./pages/dashboard/overview/Overview";
import Products from "./pages/dashboard/products/Products";
import Orders from "./pages/dashboard/orders/Orders";
import Users from "./pages/dashboard/users/Users";
import Messages from "./pages/dashboard/messages/Messages";
import Dashboard from "./pages/dashboard/Dashboard";
import AddProduct from "./pages/dashboard/products/AddProduct";
import SingleProduct from "./pages/dashboard/products/SingleProduct";
import UpdateProduct from "./pages/dashboard/products/UpdateProduct";

function App() {
  return (
    <div className="max-w-500 mx-auto">
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Dashboard />}>
          <Route index element={<Navigate to="overview" replace />} />
          <Route path="overview" element={<Overview />} />
          <Route path="products" element={<Products />} />
          <Route path="add-product" element={<AddProduct />} />
          <Route path="product/:id" element={<SingleProduct />} />
          <Route path="update/:id" element={<UpdateProduct />} />
          <Route path="orders" element={<Orders />} />
          <Route path="users" element={<Users />} />
          <Route path="messages" element={<Messages />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
