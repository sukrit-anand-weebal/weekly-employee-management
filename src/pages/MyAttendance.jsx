import { useState } from "react";
import { useApp } from "../context/AppContext";

function getToday() {
  const date = new Date();
  const offset = date.getTimezoneOffset();

  return new Date(date.getTime() - offset * 60000)
    .toISOString()
    .split("T")[0];
}

function getCurrentTime() {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function MyAttendance() {
  const {
    employees,
    interns,
    attendance: records,
    setAttendance: setRecords,
  } = useApp();

  const [personType, setPersonType] = useState("Employee");
  const [personId, setPersonId] = useState("");

  const people = personType === "Employee" ? employees : interns;

  const selectedPerson = people.find(
    (person) => String(person.id) === personId
  );

  function isSamePerson(record) {
    if (!personId) return false;

    if (personType === "Employee") {
      return (
        record.personType === "Employee" &&
        Number(record.employeeId) === Number(personId)
      );
    }

    return (
      record.personType !== "Employee" &&
      Number(record.internId) === Number(personId)
    );
  }

  const todayRecord = records.find(
    (record) =>
      isSamePerson(record) && record.date === getToday()
  );

  const history = records
    .filter(isSamePerson)
    .sort((a, b) => b.date.localeCompare(a.date));

  function handleCheckIn() {
    if (!selectedPerson || todayRecord?.checkIn) return;

    const newRecord = {
      ...(todayRecord || {}),
      id: todayRecord?.id || Date.now(),
      personType,
      ...(personType === "Employee"
        ? {
            employeeId: selectedPerson.id,
            employeeName: selectedPerson.name,
            internName: selectedPerson.name,
          }
        : {
            internId: selectedPerson.id,
            internName: selectedPerson.name,
          }),
      email: selectedPerson.email,
      date: getToday(),
      status: "Present",
      checkIn: getCurrentTime(),
      checkOut: todayRecord?.checkOut || "",
    };

    setRecords((previous) =>
      todayRecord
        ? previous.map((record) =>
            record.id === todayRecord.id ? newRecord : record
          )
        : [...previous, newRecord]
    );
  }

  function handleCheckOut() {
    if (!todayRecord?.checkIn || todayRecord.checkOut) return;

    setRecords((previous) =>
      previous.map((record) =>
        record.id === todayRecord.id
          ? { ...record, checkOut: getCurrentTime() }
          : record
      )
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Employee & Intern Portal
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-800">
            My Attendance
          </h1>

          <p className="mt-2 text-slate-500">
            Manage your daily check-in and check-out.
          </p>
        </div>

        <div className="max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5">
            <label className="mb-3 block font-semibold text-slate-700">
              Select Profile Type
            </label>

            <select
              value={personType}
              onChange={(event) => {
                setPersonType(event.target.value);
                setPersonId("");
              }}
              className="w-full rounded-xl border border-slate-300 bg-slate-50 p-4"
            >
              <option value="Employee">Employee</option>
              <option value="Intern">Intern</option>
            </select>
          </div>

          <div>
            <label className="mb-3 block font-semibold text-slate-700">
              Select {personType} Profile
            </label>

            <select
              value={personId}
              onChange={(event) => setPersonId(event.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-slate-50 p-4"
            >
              <option value="">Choose your profile</option>

              {people.map((person, index) => (
                <option key={person.id} value={person.id}>
                  {index + 1}. {person.name}
                </option>
              ))}
            </select>
          </div>

          {people.length === 0 && (
            <p className="mt-4 text-sm text-red-600">
              No {personType.toLowerCase()} records found. Please register first.
            </p>
          )}

          {selectedPerson && (
            <div className="mt-7">
              <div className="rounded-xl bg-blue-50 p-5">
                <p className="text-sm text-blue-600">
                  Welcome back
                </p>

                <h2 className="mt-1 text-2xl font-bold text-slate-800">
                  {selectedPerson.name}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  {personType === "Employee"
                    ? selectedPerson.role
                    : selectedPerson.course}
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  {selectedPerson.email}
                </p>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-green-50 p-5">
                  <p className="text-sm text-slate-500">
                    Check In
                  </p>

                  <h3 className="mt-2 text-2xl font-bold text-green-700">
                    {todayRecord?.checkIn || "--:--"}
                  </h3>
                </div>

                <div className="rounded-xl bg-blue-50 p-5">
                  <p className="text-sm text-slate-500">
                    Check Out
                  </p>

                  <h3 className="mt-2 text-2xl font-bold text-blue-700">
                    {todayRecord?.checkOut || "--:--"}
                  </h3>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  onClick={handleCheckIn}
                  disabled={Boolean(todayRecord?.checkIn)}
                  className="flex-1 rounded-xl bg-green-600 px-5 py-3 font-semibold text-white hover:bg-green-700 disabled:bg-slate-300"
                >
                  Check In
                </button>

                <button
                  onClick={handleCheckOut}
                  disabled={
                    !todayRecord?.checkIn ||
                    Boolean(todayRecord?.checkOut)
                  }
                  className="flex-1 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:bg-slate-300"
                >
                  Check Out
                </button>
              </div>

              <p className="mt-4 text-center text-sm text-slate-500">
                {!todayRecord?.checkIn
                  ? "You have not checked in today."
                  : todayRecord.checkOut
                  ? "Attendance completed for today."
                  : "You are checked in. Please check out before leaving."}
              </p>
            </div>
          )}
        </div>

        {selectedPerson && (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-xl font-bold text-slate-800">
              Attendance History
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-100 text-slate-600">
                  <tr>
                    <th className="p-4">S.No.</th>
                    <th className="p-4">Date</th>
                    <th className="p-4">Check In</th>
                    <th className="p-4">Check Out</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {history.map((record, index) => (
                    <tr key={record.id} className="border-t">
                      <td className="p-4">{index + 1}</td>
                      <td className="p-4">{record.date}</td>
                      <td className="p-4">
                        {record.checkIn || "--:--"}
                      </td>
                      <td className="p-4">
                        {record.checkOut || "Pending"}
                      </td>
                      <td className="p-4">
                        <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
                          {record.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {history.length === 0 && (
              <p className="py-8 text-center text-slate-500">
                No attendance history available.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyAttendance;