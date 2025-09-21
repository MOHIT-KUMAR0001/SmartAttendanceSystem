import { createBrowserRouter } from "react-router-dom";
import { Login } from "../pages/students/Login";
import { Signup } from "../pages/students/Signup";
import { NotFound } from "../pages/NotFound";
import { HomePage } from "../pages/Home";
import { TeacherLogin } from "../pages/faculity/TeacherLogin";
import { TeacherSignup } from "../pages/faculity/TeacherSignup";
import { TeacherDashboard } from "../pages/faculity/TeacherDashboard";
import { StudentDashboard } from "../pages/students/StudentDashboard";
import { QrScanner } from "../pages/students/QrReader";

export const router = createBrowserRouter([
  { path: "*", element: <NotFound /> },
  { path: "/", element: <HomePage /> },
  { path: "/login", element: <Login /> },
  { path: "/signup", element: <Signup /> },
  { path: "reader", element: <QrScanner /> },
  { path: "/dashboard", element: <StudentDashboard /> },
  { path: "/teacher/login", element: <TeacherLogin /> },
  { path: "/teacher/signup", element: <TeacherSignup /> },
  { path: "/teacher/dashboard", element: <TeacherDashboard /> },
]);
