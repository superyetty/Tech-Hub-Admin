import { StrictMode } from "react";
import { BrowserRouter } from "react-router-dom";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { AdminProvider } from "./components/ShopContext/AdminContext.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <AdminProvider>
      <StrictMode>
        <App />
      </StrictMode>
    </AdminProvider>
  </BrowserRouter>,
);
