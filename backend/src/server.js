import fs from "fs";
import https from "https";
import app from "./app.js";
import connectDB from "./config/database.js";

const PORT = process.env.PORT || 5000;
const USE_HTTPS = false; // Change to true if you want HTTPS and have valid certs

// Handle uncaught exceptions
process.on("uncaughtException", (err) => {
  console.error("❌ Uncaught Exception! Shutting down...");
  console.error(err.name, err.message);
  process.exit(1);
});

// Connect to database and start server
const startServer = async () => {
  try {
    await connectDB();

    let server;

    if (USE_HTTPS) {
      const options = {
        key: fs.readFileSync("./self-signed-key.pem"), // Replace with your key
        cert: fs.readFileSync("./self-signed-cert.pem"), // Replace with your cert
      };

      server = https.createServer(options, app).listen(PORT, "0.0.0.0", () => {
        console.log(
          `✅ HTTPS server running in ${process.env.NODE_ENV || "development"} mode on https://0.0.0.0:${PORT}`
        );
      });
    } else {
      server = app.listen(PORT, "0.0.0.0", () => {
        console.log(
          `✅ HTTP server running in ${process.env.NODE_ENV || "development"} mode on http://0.0.0.0:${PORT}`
        );
      });
    }

    // Handle unhandled promise rejections
    process.on("unhandledRejection", (err) => {
      console.error("❌ Unhandled Promise Rejection! Shutting down...");
      console.error(err.name, err.message);
      server.close(() => {
        process.exit(1);
      });
    });

    // Graceful shutdown on SIGTERM
    process.on("SIGTERM", () => {
      console.log("⚡ SIGTERM received. Shutting down gracefully...");
      server.close(() => {
        console.log("Process terminated");
      });
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();
