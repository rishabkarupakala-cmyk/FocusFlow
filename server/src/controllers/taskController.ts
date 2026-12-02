
import { Response } from "express";
import { AuthRequest } from "../middleware/authMiddleware.js";

import {
    getAllTasks,
    createTask,
    updateTask,
    deleteTask,
    toggleTaskCompletion,
    searchTasks,
    filterByCategory,
    filterByPriority,
    getCompletedTasks,
    getPendingTasks
} from "../services/taskService.js";

export async function fetchTasks(
    req: AuthRequest,
    res: Response
) {
    try {
        const tasks = await getAllTasks(req.user!.id);
        return res.status(200).json(tasks);
    } catch (error) {
        console.error("FETCH TASKS ERROR:", error);
        return res.status(500).json({
            message: "Failed to fetch tasks"
        });
    }
}

export async function addTask(
    req: AuthRequest,
    res: Response
) {
    try {
        const result = await createTask(req.body, req.user!.id);
        return res.status(201).json({
            message: "Task created successfully",
            result
        });
    } catch (error) {
        console.error("CREATE TASK ERROR:", error);
        return res.status(500).json({
            message: "Failed to create task"
        });
    }
}

export async function editTask(
    req: AuthRequest,
    res: Response
) {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "Invalid task ID"
            });
        }

        const result = await updateTask(id, req.body, req.user!.id);

        if (!result) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        return res.status(200).json({
            message: "Task updated successfully",
            result
        });
    } catch (error) {
        console.error("UPDATE TASK ERROR:", error);
        return res.status(500).json({
            message: "Failed to update task"
        });
    }
}

export async function removeTask(
    req: AuthRequest,
    res: Response
) {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "Invalid task ID"
            });
        }

        const result = await deleteTask(id, req.user!.id);

        if (!result) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        return res.status(200).json({
            message: "Task deleted successfully",
            result
        });
    } catch (error) {
        console.error("DELETE TASK ERROR:", error);
        return res.status(500).json({
            message: "Failed to delete task"
        });
    }
}

export async function completeTask(
    req: AuthRequest,
    res: Response
) {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "Invalid task ID"
            });
        }

        const result = await toggleTaskCompletion(id, req.user!.id);

        if (!result) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        return res.status(200).json({
            message: "Task completion updated",
            result
        });
    } catch (error) {
        console.error("COMPLETE TASK ERROR:", error);
        return res.status(500).json({
            message: "Failed to update task"
        });
    }
}

export async function searchTask(
    req: AuthRequest,
    res: Response
) {
    try {
        const title = String(req.query.title || "");
        const tasks = await searchTasks(title, req.user!.id);
        return res.status(200).json(tasks);
    } catch (error) {
        console.error("SEARCH TASKS ERROR:", error);
        return res.status(500).json({
            message: "Search failed"
        });
    }
}

export async function getTasksByCategory(
    req: AuthRequest,
    res: Response
) {
    try {
        const category = String(req.query.category || "");

        if (!category) {
            return res.status(400).json({
                message: "Category is required"
            });
        }

        const tasks = await filterByCategory(category, req.user!.id);
        return res.status(200).json(tasks);
    } catch (error) {
        console.error("FILTER CATEGORY ERROR:", error);
        return res.status(500).json({
            message: "Failed to filter tasks"
        });
    }
}

export async function getTasksByPriority(
    req: AuthRequest,
    res: Response
) {
    try {
        const priority = String(req.query.priority || "");

        if (!["Low", "Medium", "High"].includes(priority)) {
            return res.status(400).json({
                message: "Invalid priority"
            });
        }

        const tasks = await filterByPriority(priority, req.user!.id);
        return res.status(200).json(tasks);
    } catch (error) {
        console.error("FILTER PRIORITY ERROR:", error);
        return res.status(500).json({
            message: "Priority filter failed"
        });
    }
}

export async function completedTasks(
    req: AuthRequest,
    res: Response
) {
    try {
        const tasks = await getCompletedTasks(req.user!.id);
        return res.status(200).json(tasks);
    } catch (error) {
        console.error("COMPLETED TASKS ERROR:", error);
        return res.status(500).json({
            message: "Failed to fetch completed tasks"
        });
    }
}

export async function pendingTasks(
    req: AuthRequest,
    res: Response
) {
    try {
        const tasks = await getPendingTasks(req.user!.id);
        return res.status(200).json(tasks);
    } catch (error) {
        console.error("PENDING TASKS ERROR:", error);
        return res.status(500).json({
            message: "Failed to fetch pending tasks"
        });
    }
}
