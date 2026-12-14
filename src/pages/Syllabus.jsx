import { useState } from "react";
import { useApp } from "../context/AppContext";

const syllabusOptions = {
  "React Development": [
    "HTML, CSS & JavaScript",
    "React Fundamentals",
    "React Hooks & Components",
    "React Router & Forms",
    "API Integration",
  ],
  "Python Development": [
    "Python Fundamentals",
    "Data Structures",
    "Functions & OOP",
    "File Handling",
    "Exception Handling",
  ],
  "Full Stack Development": [
    "HTML, CSS & JavaScript",
    "React Development",
    "Python & FastAPI",
    "Database Management",
    "Full Stack Integration",
  ],
  "UI/UX Design": [
    "Design Fundamentals",
    "Wireframing",
    "Figma Basics",
    "Prototyping",
    "UI Design Principles",
  ],
};

function Syllabus() {
  const {
    interns,
    setInterns,
    syllabusAssignments: assignments,
    setSyllabusAssignments: setAssignments,
  } = useApp();

  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    internId: "",
    syllabus: "",
    startDate: "",
    deadline: "",
  });

  const selectedIntern = interns.find(
    (intern) => String(intern.id) === formData.internId
  );

  const availableTopics = selectedIntern
    ? syllabusOptions[selectedIntern.course] || []
    : [];

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
      ...(name === "internId" ? { syllabus: "" } : {}),
    });
  }

  function updateInterns(updatedAssignments) {
    setInterns((previousInterns) =>
      previousInterns.map((intern) => {
        const latest = [...updatedAssignments]
          .reverse()
          .find((item) => item.internId === intern.id);

        return {
          ...intern,
          assignedSyllabus: latest
            ? latest.syllabus
            : "Not Assigned",
        };
      })
    );
  }

  function resetForm() {
    setEditingId(null);
    setFormData({
      internId: "",
      syllabus: "",
      startDate: "",
      deadline: "",
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    const intern = interns.find(
      (item) => String(item.id) === formData.internId
    );

    if (!intern) return;

    let updatedAssignments;

    if (editingId !== null) {
      updatedAssignments = assignments.map((item) =>
        item.id === editingId
          ? {
              ...item,
              internId: intern.id,
              internName: intern.name,
              course: intern.course,
              syllabus: formData.syllabus,
              startDate: formData.startDate,
              deadline: formData.deadline,
            }
          : item
      );
    } else {
      const newAssignment = {
        id: Date.now(),
        internId: intern.id,
        internName: intern.name,
        course: intern.course,
        syllabus: formData.syllabus,
        startDate: formData.startDate,
        deadline: formData.deadline,
      };

      updatedAssignments = [...assignments, newAssignment];
    }

    setAssignments(updatedAssignments);
    updateInterns(updatedAssignments);
    resetForm();

    alert("Syllabus saved successfully!");
  }

  function handleEdit(item) {
    setEditingId(item.id);

    setFormData({
      internId: String(item.internId),
      syllabus: item.syllabus,
      startDate: item.startDate,
      deadline: item.deadline,
    });
  }

  function handleDelete(id) {
    if (!window.confirm("Delete this syllabus assignment?")) return;

    const updatedAssignments = assignments.filter(
      (item) => item.id !== id
    );

    setAssignments(updatedAssignments);
    updateInterns(updatedAssignments);
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-8">
      <h1 className="text-3xl font-bold text-slate-800">
        Syllabus Allocation
      </h1>

      <p className="mt-2 text-slate-500">
        Assign training syllabus and deadlines to interns.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 grid gap-5 rounded-xl bg-white p-6 shadow-sm md:grid-cols-2"
      >
        <div>
          <label className="mb-2 block font-medium">
            Select Intern
          </label>

          <select
            name="internId"
            value={formData.internId}
            onChange={handleChange}
            required
            className="w-full rounded-lg border p-3"
          >
            <option value="">Choose an intern</option>

            {interns.map((intern) => (
              <option key={intern.id} value={intern.id}>
                {intern.name} - {intern.course}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block font-medium">
            Select Syllabus
          </label>

          <select
            name="syllabus"
            value={formData.syllabus}
            onChange={handleChange}
            required
            disabled={!selectedIntern}
            className="w-full rounded-lg border p-3 disabled:bg-slate-100"
          >
            <option value="">Choose syllabus</option>

            {availableTopics.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block font-medium">
            Training Start Date
          </label>

          <input
            type="date"
            name="startDate"
            value={formData.startDate}
            onChange={handleChange}
            required
            className="w-full rounded-lg border p-3"
          />
        </div>

        <div>
          <label className="mb-2 block font-medium">
            Training Deadline
          </label>

          <input
            type="date"
            name="deadline"
            value={formData.deadline}
            onChange={handleChange}
            min={formData.startDate || undefined}
            required
            className="w-full rounded-lg border p-3"
          />
        </div>

        <div className="flex gap-3 md:col-span-2">
          <button
            type="submit"
            disabled={interns.length === 0}
            className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:bg-slate-400"
          >
            {editingId !== null ? "Update Assignment" : "Assign Syllabus"}
          </button>

          {editingId !== null && (
            <button
              type="button"
              onClick={resetForm}
              className="rounded-lg bg-slate-200 px-5 py-3 font-semibold"
            >
              Cancel
            </button>
          )}
        </div>

        {interns.length === 0 && (
          <p className="text-sm text-red-600 md:col-span-2">
            Please register an intern before assigning a syllabus.
          </p>
        )}
      </form>

      <div className="mt-8 rounded-xl bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-xl font-bold text-slate-800">
          Assigned Syllabus ({assignments.length})
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-100">
              <tr>
                <th className="p-3">S.No.</th>
                <th className="p-3">Intern</th>
                <th className="p-3">Course</th>
                <th className="p-3">Syllabus</th>
                <th className="p-3">Start Date</th>
                <th className="p-3">Deadline</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {assignments.map((item, index) => (
                <tr key={item.id} className="border-b">
                  <td className="p-3">{index + 1}</td>
                  <td className="p-3 font-medium">{item.internName}</td>
                  <td className="p-3">{item.course}</td>
                  <td className="p-3">{item.syllabus}</td>
                  <td className="p-3">{item.startDate}</td>
                  <td className="p-3">{item.deadline}</td>

                  <td className="p-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(item)}
                        className="rounded-lg bg-blue-50 px-3 py-2 text-sm text-blue-700"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(item.id)}
                        className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700"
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

        {assignments.length === 0 && (
          <p className="py-8 text-center text-slate-500">
            No syllabus assigned yet.
          </p>
        )}
      </div>
    </div>
  );
}

export default Syllabus;