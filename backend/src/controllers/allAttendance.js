import { attendanceService } from "../services/attendance.service.js";

export const getAllAttendance = async (req, res) => {
    console.log(req.body)
    try {
        const { course, year, month, date } = req.body;
        if (!course || !year || !month || !date) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const { _id } = req.user;
        const allAttendance = await attendanceService(course, year, month, date, _id);
        res.status(200).json({ success: true, attendance: allAttendance });
    } catch (error) {
        console.error("Error fetching attendance:", error);
        if (error.message) {
            return res.status(400).json({ message: error.message });
        }
        res.status(500).json({ message: "Internal server error" });
    }
}

