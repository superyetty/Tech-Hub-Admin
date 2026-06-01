import { NavLink } from "react-router-dom";

const navLinks = [
  { to: "/overview", label: "Overview" },
  { to: "/products", label: "Products" },
  { to: "/orders", label: "Orders" },
  { to: "/users", label: "Users" },
  { to: "/messages", label: "Messages" },
];

const NavBar = () => {
  return (
    <nav className="flex flex-col items-center gap-4 border-b p-4 w-55">
      {navLinks.map(({ to, label }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `px-3 py-1 rounded transition-colors ${
              isActive
                ? "bg-blue-600 text-white font-semibold"
                : "text-gray-600 hover:text-blue-600"
            }`
          }
        >
          {label}
        </NavLink>
      ))}
    </nav>
  );
  
};

export default NavBar;
