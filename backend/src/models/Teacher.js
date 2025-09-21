import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const teacherSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    minLength: [2, 'Name must be at least 2 characters long'],
    maxLength: [50, 'Name cannot exceed 50 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [
      /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
      'Please enter a valid email address'
    ]
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minLength: [6, 'Password must be at least 6 characters long']
  },
  subject: {
    type: String,
    required: [true, 'Subject is required'],
    trim: true,
    minLength: [2, 'Subject must be at least 2 characters long'],
    maxLength: [30, 'Subject cannot exceed 30 characters']
  }
}, {
  timestamps: true
});

// Pre-save hook to hash password
teacherSchema.pre('save', async function (next) {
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
teacherSchema.methods.verifyPassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};

// Method to generate auth token
teacherSchema.methods.generateAuthToken = function () {
  return jwt.sign(
    {
      teacherId: this._id,
      email: this.email,
      name: this.name,
      subject: this.subject
    },
    process.env.FACULTY_SECRET,
    { expiresIn: '1d' }
  );
};

// Exclude password from JSON responses
teacherSchema.methods.toJSON = function () {
  const teacher = this.toObject();
  delete teacher.password;
  return teacher;
};

const Teacher = mongoose.model('Teacher', teacherSchema);

export default Teacher;
