require("dotenv").config()
const express = require("express");
const connectDB = require("./config/database");
const authRoutes = require("./routes/auth");

const cors = require("cors")

const app = express();

app.use(express.json());
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(require("cookie-parser")());
app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

connectDB().then(() => {
  app.listen(PORT, () => console.log(`Maidan server on :${PORT}`));
});