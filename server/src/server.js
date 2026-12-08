require("dotenv").config()
const express = require("express");
const connectDB = require("./config/database");

const app = express();
app.use(express.json());


const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

connectDB().then(() => {
  app.listen(port, () => console.log(`Maidan server on :${port}`));
});