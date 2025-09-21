import React, { useState } from "react";
import { Api } from "../../api/axios";
import { Input } from "../../components/Input"; // Reusing the same professional Input component
import { useStudentAuth } from "../../context/StudentContext";

export const Login = () => {
  const { login } = useStudentAuth();

  const [formData, setFormData] = useState({
    uid: "",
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
      const { data } = await Api.post("/student/login", formData);
      if (data.success) {
        setMessage({
          type: "success",
          text: "Login Successful! Redirecting...",
        });

        login(data.student);
        setTimeout(() => {
          // Replace with your router's navigation method if you use one (e.g., useNavigate())
          window.location.href = "/dashboard";
        }, 1500);
      } else {
        setMessage({
          type: "error",
          text: data.message || "Invalid credentials.",
        });
      }
    } catch (error) {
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
        {/* Left Side: Branding & Visuals */}
        <div
          className="hidden md:flex flex-col justify-center items-center p-12 bg-cover bg-center"
          style={{ backgroundImage: "url('/ocean-abstract.jpg')" }}
        >
          <h2 className="text-4xl font-bold text-white mb-4 tracking-wider">
            Welcome Back
          </h2>
          <p className="text-cyan-200 text-center">
            Securely access your student dashboard.
          </p>
        </div>

        {/* Right Side: Form */}
        <div className="p-8 md:p-12">
          <h1 className="text-3xl font-bold text-gray-100 mb-2">
            Student Sign In
          </h1>
          <p className="text-gray-400 mb-8">
            Please enter your credentials to continue.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              id="uid"
              type="number"
              name="uid"
              label="University ID (UID)"
              value={formData.uid}
              onChange={handleChange}
              required
              iconClassName="ri-fingerprint-line"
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

            <div className="text-right">
              <div
                className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors duration-300"
                onClick={() => (window.location.href = "/signup")}
              >
                Create Account
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg bg-cyan-500 text-[#0A192F] font-bold tracking-wider uppercase transition-all duration-300 hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/40 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 focus:ring-offset-[#112240] disabled:opacity-60 flex items-center justify-center"
            >
              {loading ? (
                <>
                  <i className="ri-loader-4-line animate-spin mr-2"></i>
                  Verifying...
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
              {message.text}
            </div>
          )}

          <p className="text-center text-sm text-gray-400 mt-8">
            Don't have an account?{" "}
            <a
              href="/signup"
              className="font-semibold text-cyan-400 hover:text-cyan-300 transition-colors duration-300"
            >
              Sign Up Now
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};
