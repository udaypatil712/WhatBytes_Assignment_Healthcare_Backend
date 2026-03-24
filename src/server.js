const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const cookieParser = require("cookie-parser");

const app = express();
// middleaware
app.use(express.json());
app.use(cookieParser());
//external files
const connectDB = require("./config/connectionDB");
connectDB();

const authRouter = require("./router/authRouter");
const patientRouter = require("./router/patientsRouter");
const doctorRouter = require("./router/doctorRouter");
const mappingRouter = require("./router/mappingRouter");

app.use("/api/auth", authRouter);
app.use("/api", patientRouter);
app.use("/api", doctorRouter);
app.use("/api", mappingRouter);

app.get("/health", (req, res) => {
  res.send("hii from server");
});

const PORT = process.env.port || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
