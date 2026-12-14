import { useState } from "react";
import { useApp } from "../context/AppContext";

function Interns() {
  const { interns, setInterns } = useApp();

  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: "React Development",
    joiningDate: "",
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
      course: "React Development",
      joiningDate: "",
    });
    setShowForm(true);
  }

  function openEditForm(intern) {
    setEditingId(intern.id);
    setFormData({
      name: intern.name,
      email: intern.email,
      course: intern.course,
      joiningDate: intern.joiningDate,
    });
    setShowForm(true);
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (editingId !== null) {
      setInterns((previous) =>
        previous.map((intern) =>
          intern.id === editingId
            ? { ...intern, ...formData }
            : intern
        )
      );
    } else {
      const newIntern = {
        id: Date.now(),
        ...formData,
        assignedSyllabus: "Not Assigned",
      };

      setInterns((previous) => [...previous, newIntern]);
    }

    setShowForm(false);
    setEditingId(null);

    setFormData({
      name: "",
      email: "",
      course: "React Development",
      joiningDate: "",
    });
  }

  function handleDelete(id) {
    if (!window.confirm("Delete this intern?")) return;

    setInterns((previous) =>
      previous.filter((intern) => intern.id !== id)
    );
  }

  const filteredInterns = interns.filter((intern) =>
    (intern.name + " " + intern.email)
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Intern Management
          </h1>

          <p className="mt-2 text-slate-500">
            Register and manage your interns.
          </p>
        </div>

        <button
          onClick={openAddForm}
          className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700"
        >
          + Add Intern
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mt-6 grid gap-4 rounded-xl bg-white p-6 shadow-sm md:grid-cols-2"
        >
          <h2 className="text-xl font-bold md:col-span-2">
            {editingId !== null ? "Edit Intern" : "Add New Intern"}
          </h2>

          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Intern Full Name"
            required
            className="rounded-lg border p-3"
          />

          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email Address"
            required
            className="rounded-lg border p-3"
          />

          <select
            name="course"
            value={formData.course}
            onChange={handleChange}
            className="rounded-lg border p-3"
          >
            <option>React Development</option>
            <option>Python Development</option>
            <option>Full Stack Development</option>
            <option>UI/UX Design</option>
          </select>

          <input
            name="joiningDate"
            type="date"
            value={formData.joiningDate}
            onChange={handleChange}
            required
            className="rounded-lg border p-3"
          />

          <div className="flex flex-wrap gap-3 md:col-span-2">
            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700"
            >
              {editingId !== null ? "Update Intern" : "Save Intern"}
            </button>

            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                setEditingId(null);
              }}
              className="rounded-lg bg-slate-200 px-5 py-3 font-medium text-slate-700"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="mt-8 rounded-xl bg-white p-5 shadow-sm">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-slate-800">
            All Interns ({interns.length})
          </h2>

          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search interns..."
            className="rounded-lg border p-3"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-100">
              <tr>
                <th className="p-3">S.No.</th>
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Course</th>
                <th className="p-3">Joining Date</th>
                <th className="p-3">Syllabus</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredInterns.map((intern, index) => (
                <tr
                  key={intern.id}
                  className="border-b hover:bg-slate-50"
                >
                  <td className="p-3">{index + 1}</td>
                  <td className="p-3 font-medium">{intern.name}</td>
                  <td className="p-3">{intern.email}</td>
                  <td className="p-3">{intern.course}</td>
                  <td className="p-3">{intern.joiningDate}</td>
                  <td className="p-3">
                    {intern.assignedSyllabus || "Not Assigned"}
                  </td>

                  <td className="p-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => openEditForm(intern)}
                        className="rounded-lg bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(intern.id)}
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
        </div>

        {filteredInterns.length === 0 && (
          <p className="py-8 text-center text-slate-500">
            No interns found. Add your first intern.
          </p>
        )}
      </div>
    </div>
  );
}

export default Interns;