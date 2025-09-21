import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    minLength: [2, 'Name must be at least 2 characters long'],
    maxLength: [50, 'Name cannot exceed 50 characters']
  },
  uid: {
    type: String,
    required: [true, 'UID is required'],
    unique: true,
    trim: true,
    minLength: [3, 'UID must be at least 3 characters long'],
    maxLength: [20, 'UID cannot exceed 20 characters']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minLength: [6, 'Password must be at least 6 characters long']
  },
  course: {
    type: String,
    required: [true, 'course is required'],
    trim: true
  }
}, {
  timestamps: true
});

// Pre-save hook to hash password
studentSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    return next();
  }

  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Method to verify password
studentSchema.methods.verifyPassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};

// Method to generate auth token
studentSchema.methods.generateAuthToken = function () {
  return jwt.sign(
    {
      studentId: this._id,
      uid: this.uid,
      course: this.course
    },
    process.env.STUDENT_SECRET,
    { expiresIn: '1d' }
  );
};

// Exclude password from JSON responses
studentSchema.methods.toJSON = function () {
  const student = this.toObject();
  delete student.password;
  return student;
};

const Student = mongoose.model('Student', studentSchema);

export default Student;