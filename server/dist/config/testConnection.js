import pool from "./database.js";
async function testConnection() {
    try {
        const result = await pool.query("SELECT NOW()");
        console.log("Database connected successfully:", result.rows[0]);
    }
    catch (error) {
        console.error("Database connection failed:", error);
    }
    finally {
        await pool.end();
    }
}
testConnection();
