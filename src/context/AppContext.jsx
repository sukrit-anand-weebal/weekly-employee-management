import { createContext, useContext, useEffect, useState } from "react";
import employeesData from "../data/employee";

const AppContext = createContext(null);

function getStoredData(key, defaultValue) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : defaultValue;
  } catch {
    return defaultValue;
  }
}

export function AppProvider({ children }) {
  const [employees, setEmployees] = useState(() =>
    getStoredData("employees", employeesData)
  );

  const [interns, setInterns] = useState(() =>
    getStoredData("interns", [])
  );

  const [attendance, setAttendance] = useState(() =>
    getStoredData("attendance", [])
  );

  const [syllabusAssignments, setSyllabusAssignments] = useState(() =>
    getStoredData("syllabusAssignments", [])
  );

  useEffect(() => {
    localStorage.setItem("employees", JSON.stringify(employees));
  }, [employees]);

  useEffect(() => {
    localStorage.setItem("interns", JSON.stringify(interns));
  }, [interns]);

  useEffect(() => {
    localStorage.setItem("attendance", JSON.stringify(attendance));
  }, [attendance]);

  useEffect(() => {
    localStorage.setItem(
      "syllabusAssignments",
      JSON.stringify(syllabusAssignments)
    );
  }, [syllabusAssignments]);

  return (
    <AppContext.Provider
      value={{
        employees,
        setEmployees,
        interns,
        setInterns,
        attendance,
        setAttendance,
        syllabusAssignments,
        setSyllabusAssignments,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useApp must be used inside AppProvider");
  }

  return context;
}