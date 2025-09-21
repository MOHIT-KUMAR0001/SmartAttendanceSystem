import { RouterProvider } from "react-router-dom";
import { router } from "./routes/AppRoutes";
import { TeacherAuthProvider } from "./context/TeacherContext";
import { StudentAuthProvider } from "./context/StudentContext";

const App = () => {
  return (
    <>
      <TeacherAuthProvider>
        <StudentAuthProvider>
          <RouterProvider router={router} />
        </StudentAuthProvider>
      </TeacherAuthProvider>
    </>
  );
};

export default App;
