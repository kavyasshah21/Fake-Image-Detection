// // const express = require("express")
// // const app = express()
// // const cookieParser = require("cookie-parser")
// // const authRoutes = require("./routes/auth.routes")
// // const imageRoutes = require("./routes/image.routes")

// // app.use(express.json())
// // app.use(cookieParser())



// // app.use("/api/auth", authRoutes)
// // app.use("/api/images",imageRoutes)



// // module.exports = app


// // const express = require("express");
// // const cors = require("cors");
// // const cookieParser = require("cookie-parser");

// // const app = express();

// // // CORS configuration
// // app.use(cors({
// //     origin: "http://localhost:5173",
// //     credentials: true,
// //     methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
// //     allowedHeaders: ["Content-Type", "Authorization"]
// // }));

// // app.use(express.json());
// // app.use(cookieParser());

// // // Your existing routes go below this line
// // // app.use("/api/auth", authRoutes);

// // module.exports = app;




// const express = require("express");
// const cors = require("cors");
// const cookieParser = require("cookie-parser");

// const authRoutes = require("./routes/auth.routes");
// const imageRoutes = require("./routes/image.routes");

// const app = express();

// // 1. Configure CORS before registering routes
// app.use(
//   cors({
//     origin: "http://localhost:5174",
//     credentials: true,
//     methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
//     allowedHeaders: ["Content-Type", "Authorization"],
//   })
// );

// // 2. Register middleware
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
// app.use(cookieParser());

// // 3. Register API routes
// app.use("/api/auth", authRoutes);
// app.use("/api/images", imageRoutes);

// // 4. Root route for checking the backend
// app.get("/", (req, res) => {
//   res.status(200).json({
//     success: true,
//     message: "Fake Image Detection API is running",
//   });
// });

// // 5. Handle unknown routes
// app.use((req, res) => {
//   res.status(404).json({
//     success: false,
//     message: `Route not found: ${req.method} ${req.originalUrl}`,
//   });
// });

// module.exports = app;










const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const authRoutes = require("./routes/auth.routes");
const imageRoutes = require("./routes/image.routes");

const app = express();

const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  ...[process.env.FRONTEND_URL, process.env.FRONTEND_URLS]
    .filter(Boolean)
    .flatMap(value => value.split(","))
    .map(value => value.trim().replace(/\/+$/, ""))
    .filter(Boolean),
];
app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// 2. Register middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// 3. Register API routes
app.use("/api/auth", authRoutes);
app.use("/api/images", imageRoutes);

// 4. Root route for checking the backend
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Fake Image Detection API is running",
  });
});

// 5. Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

module.exports = app;
