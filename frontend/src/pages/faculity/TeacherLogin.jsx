import React, { useState } from "react";
import { Api } from "../../api/axios";
import { Input } from "../../components/Input";
import { useTeacherAuth } from "../../context/TeacherContext";
import { useNavigate } from "react-router-dom";

export const TeacherLogin = () => {
  const { login } = useTeacherAuth();

  const Navi = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const { data } = await Api.post("/teacher/login", formData);
      console.log(data);

      if (data.success) {
        setMessage({
          type: "success",
          text: "Login Successful! Redirecting...",
        });

        console.log(data.teacher);
        login(data.teacher);
        // Redirect to the teacher's dashboard after a short delay
        setTimeout(() => {
          Navi("/teacher/dashboard");
        }, 1500);
      } else {
        // Handle cases where the API returns success: false
        setMessage({
          type: "error",
          text: data.message || "Invalid credentials.",
        });
      }
    } catch (error) {
      // Handle network errors or errors thrown from the backend
      setMessage({
        type: "error",
        text:
          error.response?.data?.message ||
          "An error occurred. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#0A192F] font-sans text-gray-300 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl mx-auto grid md:grid-cols-2 bg-[#112240] rounded-2xl shadow-[0_0_15px_rgba(100,255,218,0.1),0_0_3px_rgba(100,255,218,0.1)] overflow-hidden">
        <div className="hidden md:flex flex-col justify-center items-center p-12 bg-cover bg-center">
          <h2 className="text-4xl font-bold text-white mb-4 tracking-wider">
            Educator Portal
          </h2>
          <p className="text-cyan-200 text-center">
            Access your dashboard to manage your educational content and
            students.
          </p>
        </div>

        <div className="p-8 md:p-12">
          <h1 className="text-3xl font-bold text-gray-100 mb-2">
            Teacher Sign In
          </h1>
          <p className="text-gray-400 mb-8">Welcome back. Please sign in.</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              id="email"
              type="email"
              name="email"
              label="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
              iconClassName="ri-at-line"
            />
            <Input
              id="password"
              type="password"
              name="password"
              label="Password"
              value={formData.password}
              onChange={handleChange}
              required
              iconClassName="ri-shield-keyhole-line"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg bg-cyan-500 text-[#0A192F] font-bold tracking-wider uppercase transition-all duration-300 hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/40 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 focus:ring-offset-[#112240] disabled:opacity-60 flex items-center justify-center"
            >
              {loading ? (
                <>
                  <i className="ri-loader-4-line animate-spin mr-2"></i>Signing
                  In...
                </>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          {message && (
            <div
              className={`mt-6 rounded-lg p-3 text-center text-sm font-medium ${
                message.type === "success"
                  ? "bg-green-500/10 text-green-300"
                  : "bg-red-500/10 text-red-300"
              }`}
            >
              {" "}
              {message.text}{" "}
            </div>
          )}

          <p className="text-center text-sm text-gray-400 mt-8">
            New here?{" "}
            <a
              href="/teacher/signup"
              className="font-semibold text-cyan-400 hover:text-cyan-300"
            >
              Create an Account
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};
