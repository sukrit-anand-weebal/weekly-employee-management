import { NavLink } from "react-router-dom";

function Sidebar() {
  const menuItems = [
    { name: "Dashboard", path: "/" },
    { name: "Employees", path: "/employees" },
    { name: "Interns", path: "/interns" },
    { name: "Syllabus", path: "/syllabus" },
    { name: "Attendance", path: "/attendance" },
    { name: "My Attendance", path: "/my-attendance" },
  ];

  return (
    <aside className="w-full bg-slate-900 p-5 text-white md:min-h-screen md:w-64 md:shrink-0">
      <h2 className="mb-8 text-2xl font-bold">WorkTrack</h2>

      <nav className="flex flex-wrap gap-2 md:flex-col">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            end={item.path === "/"}
            className={({ isActive }) =>
              `rounded-lg px-4 py-3 ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;