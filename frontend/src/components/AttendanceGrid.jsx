import React from "react";

export const AttendanceGrid = ({ attendanceData, loading }) => {
  if (loading) {
    return (
      <div className="flex justify-center items-center h-40">
        <i className="ri-loader-4-line animate-spin text-3xl text-[#00A4CC]"></i>
      </div>
    );
  }

  if (!attendanceData || attendanceData.length === 0) {
    return (
      <p className="text-center text-[#B9D7F0] py-6">No attendance records found.</p>
    );
  }

  const uniqueSubjects = [...new Set(attendanceData.map((rec) => rec.subject))];
  const uniqueDates = [...new Set(attendanceData.map((rec) => rec.date))];

  return (
    <div className="bg-[#0f2a4d] rounded-xl shadow-lg overflow-x-auto">
      <table className="min-w-max border-collapse">
        <thead>
          <tr>
            <th className="px-4 py-2 text-left text-xs font-medium text-[#B9D7F0] uppercase sticky left-0 bg-[#091E36]">
              Date
            </th>
            {uniqueSubjects.map((subject, idx) => (
              <th
                key={idx}
                className="px-4 py-2 text-xs font-medium text-[#B9D7F0] uppercase whitespace-nowrap"
              >
                {subject}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {uniqueDates.map((date, idx) => (
            <tr key={idx} className="border-t border-[#1a3a5f]">
              {/* Date column */}
              <td className="px-4 py-2 text-sm text-[#E0F2FE] sticky left-0 bg-[#0f2a4d]">
                {date}
              </td>

              {/* Subject columns */}
              {uniqueSubjects.map((subject, sIdx) => {
                const record = attendanceData.find(
                  (rec) => rec.date === date && rec.subject === subject
                );

                return (
                  <td key={sIdx} className="px-4 py-2 text-sm text-center text-[#B9D7F0]">
                    {record ? (
                      <div className="flex flex-col items-center">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-semibold ${
                            record.status === "Present"
                              ? "bg-[#4CAF50] text-white"
                              : record.status === "Absent"
                              ? "bg-[#F44336] text-white"
                              : "bg-[#F9A825] text-black"
                          }`}
                        >
                          {record.status}
                        </span>
                        <span className="text-xs text-[#9BBBD9]">
                          {record.time || "N/A"}
                        </span>
                      </div>
                    ) : (
                      <span className="text-xs text-[#5A6D87]">-</span>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

