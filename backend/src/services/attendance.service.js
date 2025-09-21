import { Attendance } from "../models/attendance.model.js";

export const attendanceService = async (course, year, month, date, teacherId) => {
    try {
        if (!course || !year || !month || !date || !teacherId) {
            throw new Error("All fields are required");
        }

        const attendance = await Attendance.find({
            course: course,
            year: year,
            month: month,
            date: date,
            teacherId: teacherId
        }).populate('students.studentId');

        if (!attendance || attendance.length === 0) {
            throw new Error("No attendance records found for the given criteria");
        }
        return attendance;
    } catch (error) {
        throw error;
    }
}

