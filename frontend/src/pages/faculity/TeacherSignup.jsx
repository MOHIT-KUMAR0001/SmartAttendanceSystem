import React, { useState } from "react";
import { Input } from "../../components/Input";
import { Api } from "../../api/axios";
import { useTeacherAuth } from "../../context/TeacherContext";

export const TeacherSignup = () => {
  const { login } = useTeacherAuth();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    subject: "",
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
      // Using the real Api instance to make a network request
      const { data } = await Api.post("/teacher/register", formData);

      if (data.success) {
        setMessage({
          type: "success",
          text: "Registration successful! Please login.",
        });
        login(data.teacher);
        setTimeout(() => {
          // Redirect to the teacher login page on success
          window.location.href = "/teacher/login";
        }, 2000);
      } else {
        // Handle cases where the API returns success: false
        setMessage({
          type: "error",
          text: data.message || "Registration failed.",
        });
      }
    } catch (error) {
      // Handle network errors or errors thrown by the backend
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
            Join as an Educator
          </h2>
          <p className="text-cyan-200 text-center">
            Empower the next generation of learners. Create your professional
            account.
          </p>
        </div>

        <div className="p-8 md:p-12">
          <h1 className="text-3xl font-bold text-gray-100 mb-2">
            Teacher Registration
          </h1>
          <p className="text-gray-400 mb-8">Create your educator profile.</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              id="name"
              type="text"
              name="name"
              label="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
              iconClassName="ri-user-line"
            />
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
            <Input
              id="subject"
              type="text"
              name="subject"
              label="Primary Subject"
              value={formData.subject}
              onChange={handleChange}
              required
              iconClassName="ri-book-2-line"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg bg-cyan-500 text-[#0A192F] font-bold tracking-wider uppercase transition-all duration-300 hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/40 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 focus:ring-offset-[#112240] disabled:opacity-60 flex items-center justify-center"
            >
              {loading ? (
                <>
                  <i className="ri-loader-4-line animate-spin mr-2"></i>Creating
                  Account...
                </>
              ) : (
                "Register"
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
            Already have an account?{" "}
            <a
              href="/teacher/login"
              className="font-semibold text-cyan-400 hover:text-cyan-300"
            >
              Sign In
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};
