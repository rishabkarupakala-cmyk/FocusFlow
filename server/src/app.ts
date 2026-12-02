
import express from "express";
import cors from "cors";
import taskRoutes from "./routes/taskRoutes.js";
import authRoutes from "./routes/authRoutes.js";

const app = express();

app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://focus-flow-nine-rouge.vercel.app",
        "https://focus-flow-7s8h5ar51-rishabkarupakala-cmyks-projects.vercel.app"
    ]
}));

app.use(express.json());

app.get("/", (_req, res) => {
    res.json({ message: "Welcome to FocusFlow API 🚀" });
});

app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

export default app;
