import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();

  const menu = [
    { name: "Dashboard", path: "/" },
    { name: "Products", path: "/products" },
    { name: "Sales", path: "/sales" },
  ];

  return (
    <div className="w-64 bg-white rounded-3xl p-5 shadow">

      <h2 className="font-bold text-lg mb-6">⚡ Growth</h2>

      {menu.map((item) => (
        <Link
          key={item.name}
          to={item.path}
          className={`block px-4 py-3 rounded-xl mb-2 ${
            location.pathname === item.path
              ? "bg-black text-white"
              : "text-gray-600 hover:bg-gray-100"
          }`}
        >
          {item.name}
        </Link>
      ))}

    </div>
  );
};

export default Sidebar;