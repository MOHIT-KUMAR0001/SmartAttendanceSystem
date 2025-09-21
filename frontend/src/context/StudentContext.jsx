// StudentAuth.jsx
import { useEffect } from "react";
import { createContext, useContext, useState } from "react";
import { Api } from "../api/axios";

const StudentAuthContext = createContext();

export const StudentAuthProvider = ({ children }) => {
  const [student, setStudent] = useState(null);

  const login = (StudentData) => setStudent(StudentData);
  const logout = () => setStudent(null);

  useEffect(() => {
    const fecher = async () => {
      const { data } = await Api.get("/student/dashboard");
      if (data.success) {
        console.log(data);
        login(data.student);
      }
    };
    fecher();
  }, []);

  return (
    <StudentAuthContext.Provider value={{ student, login, logout }}>
      {children}
    </StudentAuthContext.Provider>
  );
};

export const useStudentAuth = () => useContext(StudentAuthContext);
