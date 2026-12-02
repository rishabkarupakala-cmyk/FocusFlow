import pool from "../config/database.js";
export async function getAllTasks(userId) {
    const result = await pool.query(`SELECT * FROM tasks
         WHERE user_id = $1
         ORDER BY create_at DESC`, [userId]);
    return result.rows;
}
export async function createTask(task, userId) {
    const result = await pool.query(`INSERT INTO tasks
         (title, description, category, priority, due_date, user_id)
         VALUES ($1, $2, $3, $4, $5, $6)
         RETURNING *`, [
        task.title,
        task.description ?? null,
        task.category ?? null,
        task.priority,
        task.due_date || null,
        userId
    ]);
    return result.rows[0];
}
export async function updateTask(id, task, userId) {
    const result = await pool.query(`UPDATE tasks
         SET title = $1,
             description = $2,
             category = $3,
             priority = $4,
             due_date = $5
         WHERE id = $6 AND user_id = $7
         RETURNING *`, [
        task.title,
        task.description ?? null,
        task.category ?? null,
        task.priority,
        task.due_date || null,
        id,
        userId
    ]);
    return result.rows[0] ?? null;
}
export async function deleteTask(id, userId) {
    const result = await pool.query(`DELETE FROM tasks
         WHERE id = $1 AND user_id = $2
         RETURNING id`, [id, userId]);
    return result.rows[0] ?? null;
}
export async function toggleTaskCompletion(id, userId) {
    const result = await pool.query(`UPDATE tasks
         SET completed = NOT completed
         WHERE id = $1 AND user_id = $2
         RETURNING *`, [id, userId]);
    return result.rows[0] ?? null;
}
export async function searchTasks(title, userId) {
    const result = await pool.query(`SELECT * FROM tasks
         WHERE title ILIKE $1 AND user_id = $2
         ORDER BY create_at DESC`, [`%${title}%`, userId]);
    return result.rows;
}
export async function filterByCategory(category, userId) {
    const result = await pool.query(`SELECT * FROM tasks
         WHERE category = $1 AND user_id = $2
         ORDER BY create_at DESC`, [category, userId]);
    return result.rows;
}
export async function filterByPriority(priority, userId) {
    const result = await pool.query(`SELECT * FROM tasks
         WHERE priority = $1 AND user_id = $2
         ORDER BY create_at DESC`, [priority, userId]);
    return result.rows;
}
export async function getCompletedTasks(userId) {
    const result = await pool.query(`SELECT * FROM tasks
         WHERE completed = TRUE AND user_id = $1
         ORDER BY create_at DESC`, [userId]);
    return result.rows;
}
export async function getPendingTasks(userId) {
    const result = await pool.query(`SELECT * FROM tasks
         WHERE completed = FALSE AND user_id = $1
         ORDER BY create_at DESC`, [userId]);
    return result.rows;
}
