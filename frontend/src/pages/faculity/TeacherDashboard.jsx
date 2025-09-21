import React, { useState, useEffect } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Api } from "../../api/axios";

export const TeacherDashboard = () => {
  const [activeTab, setActiveTab] = useState("take");
  const [qrToken, setQrToken] = useState(null);
  const [attendanceData, setAttendanceData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    course: "",
    year: new Date().getFullYear(),
    month: new Date().getMonth() + 1,
    date: new Date().getDate(),
  });

  // Mock function to generate QR token
  const generateQrToken = async () => {
    setLoading(true);
    try {
      const { data } = await Api.get("/generate-qr-token");
      console.log(data);
      if (data.success) {
        setQrToken(data.token);
      }
    } catch (error) {
      console.error("Error generating QR token:", error);
    } finally {
      setLoading(false);
    }
  };

  // Mock function to fetch attendance
  const fetchAttendance = async () => {
    setLoading(true);
    try {
      const { data } = await Api.post("/fetch-attendance", {
        course: filters.course,
        year: filters.year,
        month: filters.month,
        date: parseInt(filters.date),
      });
      console.log(data.attendance[0].students);
      if (data.success) {
        setAttendanceData(data.attendance[0].students);
      }
    } catch (error) {
      console.error("Error fetching attendance:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === "take") {
      generateQrToken();
      const interval = setInterval(generateQrToken, 5000);
      return () => clearInterval(interval);
    }
  }, [activeTab]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleViewAttendance = () => {
    fetchAttendance();
  };

  return (
    <div className="min-h-screen bg-[#031122] p-6 font-['Inter']">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-[#091E36] rounded-xl shadow-lg p-6 mb-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-[#E0F2FE]">
                Teacher Dashboard
              </h1>
              <p className="text-[#B9D7F0]">Welcome back, John Doe</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="bg-[#00A4CC] text-white px-4 py-2 rounded-lg">
                <span className="font-semibold">Mathematics</span>
              </div>
              <div className="w-12 h-12 bg-[#00A4CC] rounded-full flex items-center justify-center text-white font-bold text-lg">
                JD
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-[#091E36] rounded-xl shadow-lg mb-6">
          <div className="flex border-b border-[#0f2a4d]">
            <button
              className={`py-4 px-6 font-medium text-lg flex items-center ${
                activeTab === "take"
                  ? "text-[#00A4CC] border-b-2 border-[#00A4CC]"
                  : "text-[#B9D7F0]"
              }`}
              onClick={() => setActiveTab("take")}
            >
              <i className="ri-qr-code-line mr-2"></i>Take Attendance
            </button>
            <button
              className={`py-4 px-6 font-medium text-lg flex items-center ${
                activeTab === "view"
                  ? "text-[#00A4CC] border-b-2 border-[#00A4CC]"
                  : "text-[#B9D7F0]"
              }`}
              onClick={() => setActiveTab("view")}
            >
              <i className="ri-calendar-event-line mr-2"></i>View Attendance
            </button>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === "take" ? (
              <div className="flex flex-col items-center">
                <h2 className="text-xl font-semibold text-[#E0F2FE] mb-4">
                  Generate QR Code for Attendance
                </h2>
                <p className="text-[#B9D7F0] mb-6">
                  Students can scan this code to mark their attendance
                </p>

                {loading ? (
                  <div className="w-64 h-64 flex items-center justify-center">
                    <i className="ri-loader-4-line animate-spin text-4xl text-[#00A4CC]"></i>
                  </div>
                ) : (
                  <div className="bg-white p-4 rounded-xl shadow-lg">
                    {qrToken && <QRCodeSVG value={qrToken} size={256} />}
                  </div>
                )}

                <div className="mt-6 bg-[#0f2a4d] p-4 rounded-lg max-w-md">
                  <div className="flex items-start">
                    <i className="ri-information-line text-[#00A4CC] text-xl mr-2 mt-1"></i>
                    <p className="text-[#B9D7F0] text-sm">
                      This QR code automatically refreshes every 5 seconds for
                      security purposes.
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <h2 className="text-xl font-semibold text-[#E0F2FE] mb-4">
                  View Attendance Records
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-[#B9D7F0] mb-1">
                      Course
                    </label>
                    <select
                      name="course"
                      value={filters.course}
                      onChange={handleFilterChange}
                      className="w-full p-2 border border-[#091E36] rounded-lg focus:ring-2 focus:ring-[#00A4CC] focus:border-[#00A4CC] bg-[#0f2a4d] text-[#E0F2FE]"
                    >
                      <option value="">Select Course</option>
                      <option value="b.tech-aiml">BTech AIML</option>
                      <option value="b.tech-cse-core">BTech CSE</option>
                      <option value="b.tech-iot">BTech Internet of things</option>
                      <option value="b.tech-ds">BTech Data Science</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#B9D7F0] mb-1">
                      Year
                    </label>
                    <select
                      name="year"
                      value={filters.year}
                      onChange={handleFilterChange}
                      className="w-full p-2 border border-[#091E36] rounded-lg focus:ring-2 focus:ring-[#00A4CC] focus:border-[#00A4CC] bg-[#0f2a4d] text-[#E0F2FE]"
                    >
                      <option value={2023}>2023</option>
                      <option value={2024}>2024</option>
                      <option value={2025}>2025</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#B9D7F0] mb-1">
                      Month
                    </label>
                    <select
                      name="month"
                      value={filters.month}
                      onChange={handleFilterChange}
                      className="w-full p-2 border border-[#091E36] rounded-lg focus:ring-2 focus:ring-[#00A4CC] focus:border-[#00A4CC] bg-[#0f2a4d] text-[#E0F2FE]"
                    >
                      {Array.from({ length: 12 }, (_, i) => i + 1).map(
                        (month) => (
                          <option key={month} value={month}>
                            {new Date(0, month - 1).toLocaleString("default", {
                              month: "long",
                            })}
                          </option>
                        )
                      )}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#B9D7F0] mb-1">
                      Date
                    </label>
                    <select
                      name="date"
                      value={filters.date}
                      onChange={handleFilterChange}
                      className="w-full p-2 border border-[#091E36] rounded-lg focus:ring-2 focus:ring-[#00A4CC] focus:border-[#00A4CC] bg-[#0f2a4d] text-[#E0F2FE]"
                    >
                      {Array.from({ length: 31 }, (_, i) => i + 1).map(
                        (date) => (
                          <option key={date} value={date}>
                            {date}
                          </option>
                        )
                      )}
                    </select>
                  </div>
                </div>

                <button
                  onClick={handleViewAttendance}
                  disabled={loading}
                  className="bg-[#00A4CC] text-white px-4 py-2 rounded-lg shadow-md hover:bg-[#008CAB] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#00A4CC] focus:ring-offset-2 focus:ring-offset-[#031122] flex items-center font-semibold uppercase"
                >
                  {loading ? (
                    <>
                      <i className="ri-loader-4-line animate-spin mr-2"></i>
                      Loading...
                    </>
                  ) : (
                    <>
                      <i className="ri-search-line mr-2"></i>
                      Search Attendance
                    </>
                  )}
                </button>

                {attendanceData && (
                  <div className="mt-6 bg-[#0f2a4d] rounded-xl shadow-lg overflow-hidden">
                    <table className="min-w-full divide-y divide-[#1a3a5f]">
                      <thead className="bg-[#091E36]">
                        <tr>
                          <th
                            scope="col"
                            className="px-6 py-3 text-left text-xs font-medium text-[#B9D7F0] uppercase tracking-wider"
                          >
                            Student ID
                          </th>
                          <th
                            scope="col"
                            className="px-6 py-3 text-left text-xs font-medium text-[#B9D7F0] uppercase tracking-wider"
                          >
                            Name
                          </th>
                          <th
                            scope="col"
                            className="px-6 py-3 text-left text-xs font-medium text-[#B9D7F0] uppercase tracking-wider"
                          >
                            Status
                          </th>
                          <th
                            scope="col"
                            className="px-6 py-3 text-left text-xs font-medium text-[#B9D7F0] uppercase tracking-wider"
                          >
                            Time
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-[#0f2a4d] divide-y divide-[#1a3a5f]">
                        {attendanceData.map((student) => (
                          <tr key={student.studentId}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-[#B9D7F0]">
                              {student.studentId.uid}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-[#E0F2FE]">
                              {student.studentId.name}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span
                                className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-[#4CAF50] text-white`} 
                              > Present
                                {student.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-[#B9D7F0]">
                              {student.markedAt || "N/A"}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
