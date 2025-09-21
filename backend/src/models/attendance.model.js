import mongoose from "mongoose";

const studentSubSchema = new mongoose.Schema(
    {
        studentId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Student",
            required: true,
        },
        markedAt: {
            type: Date,
            default: Date.now,
        },
    },
    { _id: false }
);

const attendanceSchema = new mongoose.Schema(
    {
        teacherId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Teacher",
            required: true,
        },
        course: {
            type: String,
            required: true,
            trim: true,
        },
        date: { type: Number, required: true },  // 1–31
        month: { type: Number, required: true }, // 1–12
        week: { type: String, required: true },  // monday to friday
        year: { type: Number, required: true },  // e.g. 2025
        students: {
            type: [studentSubSchema],
            default: [],
        },
        subject: {
            type: String, required: true, trim: true
        }
    },
    { timestamps: true }
);

export const Attendance = mongoose.model("Attendance", attendanceSchema);
