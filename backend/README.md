# Teacher Authentication Backend

A production-level backend API for teacher authentication built with Node.js, Express, MongoDB, JWT, and bcrypt.

## 🚀 Features

- **Complete Authentication System**: Register, login, and protected routes
- **JWT Token-based Authentication**: Secure token generation and verification
- **Password Security**: bcrypt hashing with salt rounds
- **MongoDB Integration**: Mongoose ODM with schema validation
- **Production-Ready**: Error handling, logging, CORS, and security best practices
- **ES6+ Modules**: Modern JavaScript with import/export syntax
- **Scalable Architecture**: Modular folder structure for easy expansion

## 📁 Project Structure

```
src/
├── config/          # Database configuration
├── controllers/     # Request handlers and business logic
├── middleware/      # Authentication and error handling middleware
├── models/          # Mongoose schemas and models
├── routes/          # API route definitions
├── services/        # Business logic services (ready for expansion)
├── utils/           # Helper functions and utilities
├── app.js           # Express app configuration
└── server.js        # Server entry point
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Installation Steps

1. **Clone and navigate to the project:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```
   
   Edit the `.env` file with your actual values:
   ```env
   MONGO_URI=mongodb://localhost:27017/teacher_auth_db
   JWT_SECRET=your_super_secret_jwt_key_here
   PORT=5000
   NODE_ENV=development
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **For production:**
   ```bash
   npm start
   ```

## 📚 API Endpoints

### Authentication Routes (`/api/auth`)

#### Register Teacher
- **POST** `/api/auth/register`
- **Body:**
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "subject": "Mathematics"
  }
  ```
- **Response:**
  ```json
  {
    "success": true,
    "message": "Teacher registered successfully",
    "teacher": { ... },
    "token": "jwt_token_here"
  }
  ```

#### Login Teacher
- **POST** `/api/auth/login`
- **Body:**
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response:**
  ```json
  {
    "success": true,
    "message": "Login successful",
    "teacher": { ... },
    "token": "jwt_token_here"
  }
  ```

#### Dashboard (Protected)
- **GET** `/api/auth/dashboard`
- **Headers:** `Authorization: Bearer <token>`
- **Response:**
  ```json
  {
    "success": true,
    "message": "Welcome to the dashboard",
    "teacher": { ... }
  }
  ```

#### Profile (Protected)
- **GET** `/api/auth/profile`
- **Headers:** `Authorization: Bearer <token>`
- **Response:**
  ```json
  {
    "success": true,
    "message": "Profile retrieved successfully",
    "teacher": { ... }
  }
  ```

### Health Check
- **GET** `/health`
- **Response:**
  ```json
  {
    "success": true,
    "message": "Server is running successfully",
    "timestamp": "2025-08-31T10:00:00.000Z"
  }
  ```

## 🔒 Security Features

- **Password Hashing**: bcrypt with 12 salt rounds
- **JWT Authentication**: Secure token-based authentication
- **Input Validation**: Mongoose schema validation
- **Error Handling**: Centralized error handling with proper status codes
- **CORS Protection**: Configurable cross-origin resource sharing
- **Request Logging**: Morgan middleware for HTTP request logging

## 🗃️ Database Schema

### Teacher Model
```javascript
{
  name: String (required, 2-50 chars),
  email: String (required, unique, valid email),
  password: String (required, min 6 chars, hashed),
  subject: String (required, 2-30 chars),
  createdAt: Date,
  updatedAt: Date
}
```

## 🚀 Development Scripts

```bash
# Start development server with nodemon
npm run dev

# Start production server
npm start

# Run the application
node src/server.js
```

## 🔧 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `MONGO_URI` | MongoDB connection string | `mongodb://localhost:27017/teacher_auth_db` |
| `JWT_SECRET` | Secret key for JWT tokens | Required |
| `PORT` | Server port | `5000` |
| `NODE_ENV` | Environment mode | `development` |
| `FRONTEND_URL` | Frontend URL for CORS | `http://localhost:3000` |

## 📈 Future Enhancements

This backend is designed to be easily extensible. Potential additions include:

- Student authentication module
- Role-based access control (RBAC)
- Password reset functionality
- Email verification
- Rate limiting
- API documentation with Swagger
- Unit and integration tests
- Redis for session management
- File upload capabilities

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the ISC License.

## 👥 Support

For support or questions, please create an issue in the repository or contact the development team.

---

**Built with ❤️ using Node.js, Express, MongoDB, and modern JavaScript**