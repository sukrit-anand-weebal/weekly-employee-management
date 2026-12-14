import { useState } from "react";
import { useApp } from "../context/AppContext";

function getToday() {
  const date = new Date();
  const offset = date.getTimezoneOffset();

  return new Date(date.getTime() - offset * 60000)
    .toISOString()
    .split("T")[0];
}

function Attendance() {
  const { employees, interns, attendance, setAttendance } = useApp();

  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    personType: "Intern",
    personId: "",
    date: getToday(),
    status: "Present",
  });

  const people =
    formData.personType === "Employee" ? employees : interns;

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
      ...(name === "personType" ? { personId: "" } : {}),
    });
  }

  function resetForm() {
    setEditingId(null);
    setFormData({
      personType: "Intern",
      personId: "",
      date: getToday(),
      status: "Present",
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    const person = people.find(
      (item) => String(item.id) === formData.personId
    );

    if (!person) return;

    const isEmployee = formData.personType === "Employee";

    const existingRecord = attendance.find((record) => {
      if (record.id === editingId) return true;
      if (record.date !== formData.date) return false;

      return isEmployee
        ? record.personType === "Employee" &&
            Number(record.employeeId) === person.id
        : record.personType !== "Employee" &&
            Number(record.internId) === person.id;
    });

    const updatedRecord = {
      id: existingRecord?.id || Date.now(),
      personType: formData.personType,
      ...(isEmployee
        ? {
            employeeId: person.id,
            employeeName: person.name,
            internName: person.name,
          }
        : {
            internId: person.id,
            internName: person.name,
          }),
      email: person.email,
      date: formData.date,
      status: formData.status,
      ...(existingRecord?.checkIn !== undefined
        ? { checkIn: existingRecord.checkIn }
        : {}),
      ...(existingRecord?.checkOut !== undefined
        ? { checkOut: existingRecord.checkOut }
        : {}),
    };

    const updatedRecords = existingRecord
      ? attendance.map((record) =>
          record.id === existingRecord.id ? updatedRecord : record
        )
      : [...attendance, updatedRecord];

    setAttendance(updatedRecords);
    resetForm();
  }

  function handleEdit(record) {
    const type =
      record.personType === "Employee" ? "Employee" : "Intern";

    setEditingId(record.id);

    setFormData({
      personType: type,
      personId: String(
        type === "Employee" ? record.employeeId : record.internId
      ),
      date: record.date,
      status: record.status,
    });
  }

  function handleDelete(id) {
    if (!window.confirm("Delete this attendance record?")) return;

    setAttendance((previous) =>
      previous.filter((record) => record.id !== id)
    );
  }

  const filteredRecords = attendance
    .filter((record) => {
      const name = record.employeeName || record.internName || "";

      return `${name} ${record.email} ${record.personType || "Intern"}`
        .toLowerCase()
        .includes(search.toLowerCase());
    })
    .sort((a, b) => b.date.localeCompare(a.date));

  const todayAttendance = attendance.filter(
  (record) => record.date === getToday()
);

const presentCount = todayAttendance.filter(
  (record) => record.status === "Present"
).length;

const absentCount = todayAttendance.filter(
  (record) => record.status === "Absent"
).length;

const leaveCount = todayAttendance.filter(
  (record) => record.status === "Leave"
).length;

const lateCount = todayAttendance.filter(
  (record) => record.status === "Late"
).length;

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-8">
      <h1 className="text-3xl font-bold text-slate-800">
        Attendance Management
      </h1>

      <p className="mt-2 text-slate-500">
        Manage employee and intern attendance.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { title: "Present", count: presentCount },
          { title: "Absent", count: absentCount },
          { title: "On Leave", count: leaveCount },
          { title: "Late", count: lateCount },
        ].map((item) => (
          <div key={item.title} className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">{item.title}</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-800">
              {item.count}
            </h2>
          </div>
        ))}
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-8 grid gap-4 rounded-xl bg-white p-6 shadow-sm md:grid-cols-4"
      >
        <div>
          <label className="mb-2 block font-medium">Person Type</label>
          <select
            name="personType"
            value={formData.personType}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          >
            <option value="Intern">Intern</option>
            <option value="Employee">Employee</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block font-medium">
            Select {formData.personType}
          </label>
          <select
            name="personId"
            value={formData.personId}
            onChange={handleChange}
            required
            className="w-full rounded-lg border p-3"
          >
            <option value="">Choose {formData.personType}</option>
            {people.map((person) => (
              <option key={person.id} value={person.id}>
                {person.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block font-medium">Attendance Date</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
            className="w-full rounded-lg border p-3"
          />
        </div>

        <div>
          <label className="mb-2 block font-medium">Attendance Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          >
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
            <option value="Leave">Leave</option>
            <option value="Late">Late</option>
          </select>
        </div>

        <div className="flex gap-3 md:col-span-4">
          <button
            type="submit"
            disabled={people.length === 0}
            className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:bg-slate-400"
          >
            {editingId !== null ? "Update Attendance" : "Save Attendance"}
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
      </form>

      <div className="mt-8 rounded-xl bg-white p-6 shadow-sm">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-slate-800">
            Attendance Records ({attendance.length})
          </h2>

          <input
            type="text"
            placeholder="Search name or email..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="rounded-lg border p-3"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-100">
              <tr>
                <th className="p-3">S.No.</th>
                <th className="p-3">Type</th>
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Date</th>
                <th className="p-3">Status</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredRecords.map((record, index) => (
                <tr key={record.id} className="border-b">
                  <td className="p-3">{index + 1}</td>
                  <td className="p-3">
                    {record.personType || "Intern"}
                  </td>
                  <td className="p-3 font-medium">
                    {record.employeeName || record.internName}
                  </td>
                  <td className="p-3">{record.email}</td>
                  <td className="p-3">{record.date}</td>
                  <td className="p-3">{record.status}</td>
                  <td className="p-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(record)}
                        className="rounded-lg bg-blue-50 px-3 py-2 text-sm text-blue-700"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(record.id)}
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

        {filteredRecords.length === 0 && (
          <p className="py-8 text-center text-slate-500">
            No attendance records found.
          </p>
        )}
      </div>
    </div>
  );
}

export default Attendance;