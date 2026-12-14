import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Employees from "./pages/employee";
import Dashboard from "./pages/dashboard";
import Interns from "./pages/Interns";
import Syllabus from "./pages/syllabus";
import Attendance from "./pages/Attendance";
import MyAttendance from "./pages/MyAttendance";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen md:flex">
        <Sidebar />

        <main className="min-w-0 flex-1">
          <Routes>
            <Route path="/" element={<Dashboard />} />

            <Route path="/employees" element={<Employees />} />

            <Route path="/interns" element={<Interns />} />

            <Route path="/syllabus" element={<Syllabus />} />

            <Route path="/attendance" element={<Attendance />} />

            <Route
              path="/my-attendance"
              element={<MyAttendance />}
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;