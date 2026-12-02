
import express from "express";
import cors from "cors";
import taskRoutes from "./routes/taskRoutes.js";
import authRoutes from "./routes/authRoutes.js";

const app = express();

app.use(cors({
    origin: (origin, callback) => {
        const allowed =
            !origin ||
            origin === "http://localhost:5173" ||
            origin === "https://focus-flow-nine-rouge.vercel.app" ||
            /^https:\/\/focus-flow-[a-z0-9-]+-rishabkarupakala-cmyks-projects\.vercel\.app$/.test(origin);

        if (allowed) {
            return callback(null, true);
        }

        return callback(new Error(`CORS blocked origin: ${origin}`));
    }
}));

app.use(express.json());

app.get("/", (_req, res) => {
    res.json({ message: "Welcome to FocusFlow API 🚀" });
});

app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

export default app;
