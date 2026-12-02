
import pool from "../config/database.js";
import bcrypt from "bcrypt";
import { generateToken } from "../utils/jwt.js";
import { User } from "../types/user.js";

export async function registerUser(user: User) {
    const existing = await pool.query(
        "SELECT id FROM users WHERE email = $1",
        [user.email]
    );

    if (existing.rowCount && existing.rowCount > 0) {
        throw new Error("Email already registered");
    }

    const hashedPassword = await bcrypt.hash(user.password, 10);

    const result = await pool.query(
        `INSERT INTO users (name, email, password)
         VALUES ($1, $2, $3)
         RETURNING id`,
        [user.name, user.email, hashedPassword]
    );

    return {
        id: Number(result.rows[0].id)
    };
}

export async function loginUser(
    email: string,
    password: string
) {
    const result = await pool.query(
        `SELECT id, name, email, password
         FROM users
         WHERE email = $1`,
        [email]
    );

    if (result.rows.length === 0) {
        throw new Error("Invalid email or password");
    }

    const user = result.rows[0];

    const match = await bcrypt.compare(
        password,
        user.password
    );

    if (!match) {
        throw new Error("Invalid email or password");
    }

    const id = Number(user.id);
    const token = generateToken(id);

    return {
        token,
        user: {
            id,
            name: user.name,
            email: user.email
        }
    };
}
