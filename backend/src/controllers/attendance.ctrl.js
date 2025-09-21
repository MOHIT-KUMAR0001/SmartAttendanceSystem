import { Attendance } from "../models/attendance.model.js";
import Teacher from "../models/Teacher.js";

export const markAttendance = async (req, res) => {
    try {
        const { teacherId } = req.teacher;
        const { subject } = await Teacher.findById(teacherId).select('subject');
 
        const { _id: studentId, course } = req.student;

        const now = new Date();
        const daysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

        const dayOfWeek = daysOfWeek[now.getDay()];
        const date = now.getDate();
        const month = now.getMonth() + 1;
        const year = now.getFullYear();

        // Ensure attendance record exists
        await Attendance.updateOne(
            { teacherId, course, subject, date, month, year },
            {
                $setOnInsert: {
                    subject: subject,
                    dayOfWeek: dayOfWeek,
                    students: []
                }
            },
            { upsert: true }
        );

        // Push student only if not already marked
        const result = await Attendance.updateOne(
            {
                teacherId,
                course,
                subject,
                date,
                month,
                year,
                'students.studentId': { $ne: studentId }
            },
            {
                $push: {
                    students: { studentId: studentId, markedAt: now }
                }
            }
        );

        if (result.modifiedCount > 0) {
            return res.status(201).json({ success: true, message: "Attendance marked successfully" });
        } else {
            return res.status(200).json({ success: true, message: "Attendance has already been marked for this session" });
        }

    } catch (err) {
        console.error("Error marking attendance:", err);
        res.status(500).json({ error: "Internal Server Error" });
    }
};


export const getStudentAttendanceMatrix = async (req, res) => {
    try {
      const { _id: studentId, course } = req.student;
  
      // Fetch all attendance docs for the student’s course
      const records = await Attendance.find({ course }).lean();
  
      // Collect unique subjects & dates
      const subjects = [...new Set(records.map(r => r.subject))];
      const dates = [...new Set(records.map(r => `${r.date}-${r.month}-${r.year}`))];
  
      // Sort dates (optional)
      dates.sort((a, b) => {
        const [da, ma, ya] = a.split("-").map(Number);
        const [db, mb, yb] = b.split("-").map(Number);
        return new Date(ya, ma - 1, da) - new Date(yb, mb - 1, db);
      });
  
      // Build matrix
      const matrix = dates.map(dateStr => {
        const [d, m, y] = dateStr.split("-").map(Number);
  
        const row = { date: dateStr };
        subjects.forEach(subject => {
          const record = records.find(
            r => r.subject === subject && r.date === d && r.month === m && r.year === y
          );
  
          if (!record) {
            row[subject] = "N/A"; // no class that day
          } else {
            const isPresent = record.students.some(
              s => s.studentId.toString() === studentId.toString()
            );
            row[subject] = isPresent ? "Present" : "Absent";
          }
        });
  
        return row;
      });
  
      res.json({ success: true, subjects, dates, matrix });
    } catch (err) {
      console.error("Error building attendance matrix:", err);
      res.status(500).json({ error: "Internal Server Error" });
    }
  };
  