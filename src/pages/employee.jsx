import { useState } from "react";
import { useApp } from "../context/AppContext";

function Employees() {
  const { employees, setEmployees } = useApp();

  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "Engineering",
    role: "",
  });

  const departments = [
    ...new Set(employees.map((employee) => employee.department)),
  ];

  const filteredEmployees = employees.filter((employee) => {
    const matchesSearch =
      `${employee.name} ${employee.email}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesDepartment =
      department === "All" || employee.department === department;

    return matchesSearch && matchesDepartment;
  });

  function handleChange(event) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  }

  function openAddForm() {
    setEditingId(null);
    setFormData({
      name: "",
      email: "",
      department: "Engineering",
      role: "",
    });
    setShowForm(true);
  }

  function openEditForm(employee) {
    setEditingId(employee.id);
    setFormData({
      name: employee.name,
      email: employee.email,
      department: employee.department,
      role: employee.role,
    });
    setShowForm(true);
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (editingId !== null) {
      setEmployees((previous) =>
        previous.map((employee) =>
          employee.id === editingId
            ? { ...employee, ...formData }
            : employee
        )
      );
    } else {
      const newEmployee = {
        id: Date.now(),
        ...formData,
      };

      setEmployees((previous) => [...previous, newEmployee]);
    }

    setShowForm(false);
    setEditingId(null);
    setFormData({
      name: "",
      email: "",
      department: "Engineering",
      role: "",
    });
  }

  function handleDelete(id) {
    if (!window.confirm("Delete this employee?")) return;

    setEmployees((previous) =>
      previous.filter((employee) => employee.id !== id)
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Team Management
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-800">
            Employees
          </h1>

          <p className="mt-2 text-slate-500">
            Manage your employee records in one place.
          </p>
        </div>

        <button
          onClick={openAddForm}
          className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white shadow-sm hover:bg-blue-700"
        >
          + Add Employee
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mt-6 grid gap-4 rounded-2xl bg-white p-6 shadow-sm md:grid-cols-2"
        >
          <h2 className="text-xl font-bold md:col-span-2">
            {editingId !== null ? "Edit Employee" : "Add New Employee"}
          </h2>

          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Employee Name"
            required
            className="rounded-xl border p-3"
          />

          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email Address"
            required
            className="rounded-xl border p-3"
          />

          <select
            name="department"
            value={formData.department}
            onChange={handleChange}
            className="rounded-xl border p-3"
          >
            <option>Engineering</option>
            <option>HR</option>
            <option>Design</option>
            <option>Marketing</option>
            <option>Finance</option>
          </select>

          <input
            name="role"
            value={formData.role}
            onChange={handleChange}
            placeholder="Job Role"
            required
            className="rounded-xl border p-3"
          />

          <div className="flex gap-3 md:col-span-2">
            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
            >
              {editingId !== null ? "Update Employee" : "Save Employee"}
            </button>

            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                setEditingId(null);
              }}
              className="rounded-xl bg-slate-200 px-5 py-3 font-semibold text-slate-700"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Total Employees</p>
          <h2 className="mt-2 text-3xl font-bold text-blue-600">
            {employees.length}
          </h2>
        </div>

        <div className="rounded-xl bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Departments</p>
          <h2 className="mt-2 text-3xl font-bold text-purple-600">
            {departments.length}
          </h2>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="w-full rounded-xl border bg-white p-3 outline-none focus:ring-2 focus:ring-blue-200"
        />

        <select
          value={department}
          onChange={(event) => setDepartment(event.target.value)}
          className="rounded-xl border bg-white p-3"
        >
          <option value="All">All Departments</option>

          {departments.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-slate-100 text-slate-600">
            <tr>
              <th className="p-4">S.No.</th>
              <th className="p-4">Name</th>
              <th className="p-4">Email</th>
              <th className="p-4">Department</th>
              <th className="p-4">Role</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredEmployees.map((employee, index) => (
              <tr key={employee.id} className="border-t hover:bg-slate-50">
                <td className="p-4 font-medium">{index + 1}</td>
                <td className="p-4 font-semibold">{employee.name}</td>
                <td className="p-4">{employee.email}</td>
                <td className="p-4">{employee.department}</td>
                <td className="p-4">{employee.role}</td>

                <td className="p-4">
                  <div className="flex gap-2">
                    <button
                      onClick={() => openEditForm(employee)}
                      className="rounded-lg bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(employee.id)}
                      className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredEmployees.length === 0 && (
          <p className="p-8 text-center text-slate-500">
            No employees found.
          </p>
        )}
      </div>
    </div>
  );
}

export default Employees;