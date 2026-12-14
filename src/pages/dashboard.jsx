import { useApp } from "../context/AppContext";

function getToday() {
  const date = new Date();
  const offset = date.getTimezoneOffset();

  return new Date(date.getTime() - offset * 60000)
    .toISOString()
    .split("T")[0];
}

function Dashboard() {
  const {
    employees,
    interns,
    attendance,
    syllabusAssignments,
  } = useApp();

  const todayDate = getToday();

  const todayAttendance = attendance.filter(
    (record) => record.date === todayDate
  );

  const present = todayAttendance.filter(
    (record) => record.status === "Present"
  ).length;

  const absent = todayAttendance.filter(
    (record) => record.status === "Absent"
  ).length;

  const leave = todayAttendance.filter(
    (record) => record.status === "Leave"
  ).length;

  const late = todayAttendance.filter(
    (record) => record.status === "Late"
  ).length;

  const departments = [
    ...new Set(employees.map((employee) => employee.department)),
  ];

  const upcomingDeadlines = [...syllabusAssignments]
    .filter((item) => item.deadline >= todayDate)
    .sort((a, b) => a.deadline.localeCompare(b.deadline))
    .slice(0, 5);

  const recentAttendance = [...attendance]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);

  const stats = [
    {
      title: "Total Employees",
      count: employees.length,
      color: "text-blue-600",
    },
    {
      title: "Total Interns",
      count: interns.length,
      color: "text-purple-600",
    },
    {
      title: "Present Today",
      count: present,
      color: "text-green-600",
    },
    {
      title: "Syllabus Assigned",
      count: syllabusAssignments.length,
      color: "text-orange-600",
    },
  ];

  const attendanceStats = [
    { title: "Present", count: present, color: "bg-green-500" },
    { title: "Absent", count: absent, color: "bg-red-500" },
    { title: "On Leave", count: leave, color: "bg-yellow-500" },
    { title: "Late", count: late, color: "bg-blue-500" },
  ];

  const totalToday = todayAttendance.length;

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-8">
      <h1 className="text-3xl font-bold text-slate-800">
        Admin Dashboard
      </h1>

      <p className="mt-2 text-slate-500">
        Overview of your employees, interns and training.
      </p>

      {/* Statistics */}
      <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <div
            key={item.title}
            className="rounded-xl bg-white p-6 shadow-sm"
          >
            <p className="text-sm text-slate-500">
              {item.title}
            </p>

            <h2 className={`mt-3 text-3xl font-bold ${item.color}`}>
              {item.count}
            </h2>
          </div>
        ))}
      </div>

      {/* Attendance Overview */}
      <div className="mt-8 rounded-xl bg-white p-6 shadow-sm">
        <div className="mb-6 flex flex-wrap justify-between gap-3">
          <h2 className="text-xl font-bold text-slate-800">
            Today's Attendance Overview
          </h2>

          <span className="text-sm text-slate-500">
            {todayDate}
          </span>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {attendanceStats.map((item) => (
            <div key={item.title}>
              <div className="mb-2 flex justify-between">
                <span className="text-slate-600">
                  {item.title}
                </span>
                <span className="font-semibold">
                  {item.count}
                </span>
              </div>

              <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full ${item.color}`}
                  style={{
                    width: `${
                      totalToday
                        ? (item.count / totalToday) * 100
                        : 0
                    }%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {totalToday === 0 && (
          <p className="mt-5 text-sm text-slate-500">
            No attendance records for today.
          </p>
        )}
      </div>

      {/* Department and Interns */}
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-bold text-slate-800">
            Department Overview
          </h2>

          {departments.map((department) => {
            const count = employees.filter(
              (employee) => employee.department === department
            ).length;

            return (
              <div
                key={department}
                className="flex justify-between border-b py-4 last:border-0"
              >
                <span className="text-slate-600">
                  {department}
                </span>

                <span className="font-semibold">
                  {count}
                </span>
              </div>
            );
          })}
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-bold text-slate-800">
            Recent Interns
          </h2>

          {interns.slice(-5).reverse().map((intern) => (
            <div
              key={intern.id}
              className="border-b py-4 last:border-0"
            >
              <p className="font-semibold text-slate-800">
                {intern.name}
              </p>

              <p className="mt-1 text-sm text-slate-500">
                {intern.course}
              </p>
            </div>
          ))}

          {interns.length === 0 && (
            <p className="text-slate-500">
              No interns registered yet.
            </p>
          )}
        </div>
      </div>

      {/* Upcoming Deadlines */}
      <div className="mt-8 rounded-xl bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-xl font-bold text-slate-800">
          Upcoming Training Deadlines
        </h2>

        {upcomingDeadlines.map((item) => (
          <div
            key={item.id}
            className="flex flex-wrap justify-between gap-3 border-b py-4 last:border-0"
          >
            <div>
              <p className="font-semibold text-slate-800">
                {item.internName}
              </p>

              <p className="mt-1 text-sm text-slate-500">
                {item.syllabus}
              </p>
            </div>

            <p className="text-sm font-medium text-orange-600">
              Due: {item.deadline}
            </p>
          </div>
        ))}

        {upcomingDeadlines.length === 0 && (
          <p className="text-slate-500">
            No upcoming deadlines.
          </p>
        )}
      </div>

      {/* Recent Attendance */}
      <div className="mt-8 rounded-xl bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-xl font-bold text-slate-800">
          Recent Attendance
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-100">
              <tr>
                <th className="p-3">Name</th>
                <th className="p-3">Type</th>
                <th className="p-3">Date</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>

            <tbody>
              {recentAttendance.map((record) => (
                <tr key={record.id} className="border-b">
                  <td className="p-3 font-medium">
                    {record.employeeName || record.internName}
                  </td>

                  <td className="p-3">
                    {record.personType || "Intern"}
                  </td>

                  <td className="p-3">{record.date}</td>

                  <td className="p-3">{record.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {recentAttendance.length === 0 && (
          <p className="py-5 text-center text-slate-500">
            No attendance records available.
          </p>
        )}
      </div>
    </div>
  );
}

export default Dashboard;