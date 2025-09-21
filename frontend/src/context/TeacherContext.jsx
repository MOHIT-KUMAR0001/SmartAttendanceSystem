// teacherAuth.jsx
import { createContext, useContext, useState, useEffect } from "react";
import { Api } from "../api/axios";

const TeacherAuthContext = createContext();

export const TeacherAuthProvider = ({ children }) => {
  const [teacher, setTeacher] = useState(null);

  const login = (teacherData) => setTeacher(teacherData);
  const logout = () => setTeacher(null);

  useEffect(() => {
    const fetchUser = async () => {
      const { data } = await Api.get("/teacher/dashboard");
      if (data.success) {
        login(data.teacher);
      }
    };
    fetchUser();
  }, []);

  return (
    <TeacherAuthContext.Provider value={{ teacher, login, logout }}>
      {children}
    </TeacherAuthContext.Provider>
  );
};

export const useTeacherAuth = () => useContext(TeacherAuthContext);
