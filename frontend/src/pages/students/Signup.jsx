import React, { useState } from "react";
import { Api } from "../../api/axios";
import { Input } from "../../components/Input";
import { useStudentAuth } from "../../context/StudentContext";
import { useNavigate } from "react-router-dom";

export const Signup = () => {
  const { login } = useStudentAuth();
  const Navi = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    uid: "",
    password: "",
    course: "",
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
      const { data } = await Api.post("/student/register", formData);
      if (data.success) {
        login(data.student);
        setMessage({ type: "success", text: data.message });
        Navi("/dashboard");
      } else {
        setMessage({ type: "error", text: "Something went wrong." });
      }
    } catch (error) {
      alert(JSON.stringify(error));
      setMessage({
        type: "error",
        text: error.response?.data?.message || error.message,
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
            Join Our Platform
          </h2>
          <p className="text-cyan-200 text-center">
            Unlock seamless and secure access to your academic world.
          </p>
        </div>

        {/* Right Side: Form */}
        <div className="p-8 md:p-12">
          <h1 className="text-3xl font-bold text-gray-100 mb-2">
            Create Your Account
          </h1>
          <p className="text-gray-400 mb-8">
            Begin your journey with us today.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              id="name"
              type="text"
              name="name"
              label="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
              icon={<i className="ri-user-line"></i>}
            />
            <Input
              id="uid"
              type="number"
              name="uid"
              label="University ID (UID)"
              value={formData.uid}
              onChange={handleChange}
              required
              icon={<i className="ri-fingerprint-line"></i>}
            />
            <Input
              id="password"
              type="password"
              name="password"
              label="Password"
              value={formData.password}
              onChange={handleChange}
              required
              icon={<i className="ri-shield-keyhole-line"></i>}
            />
            <Input
              id="course"
              type="select"
              name="course"
              label="Course"
              value={formData.course}
              onChange={handleChange}
              required
              icon={<i className="ri-book-open-line"></i>}
            >
              <option value="">Select your course</option>
              <option value="b.tech-cse-core">B.Tech CSE</option>
              <option value="b.tech-cse-aiml">B.Tech ECE</option>
              <option value="b.tech-cse-iot">B.Tech ME</option>
              <option value="bca">BCA</option>
              <option value="mca">MCA</option>
            </Input>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg bg-cyan-500 text-[#0A192F] font-bold tracking-wider uppercase transition-all duration-300 hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/40 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 focus:ring-offset-[#112240] disabled:opacity-60 flex items-center justify-center"
            >
              {loading ? (
                <>
                  <i className="ri-loader-4-line animate-spin mr-2"></i>
                  Processing...
                </>
              ) : (
                "Sign Up"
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
        </div>
      </div>
    </div>
  );
};
