import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({
  path: path.join(__dirname, ".env"),
});

// console.log("========== DEBUG ==========");
// console.log("process.cwd():", process.cwd());
// console.log("__dirname:", new URL('.', import.meta.url).pathname);
// console.log("RESEND_API_KEY:", process.env.RESEND_API_KEY);
// console.log("===========================");

import express from "express";
import cors from "cors";
import connectDB from './src/config/db.js';

import authRoutes from "./src/routes/authRoutes.js";


connectDB();

const app = express();

app.use(cors());
app.use(express.json());


app.use("/api/auth", authRoutes);

//is it required
app.get("/", (req, res) => {
  res.send("API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
