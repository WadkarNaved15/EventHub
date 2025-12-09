import pool from "./database.js";
import bcrypt from "bcrypt";

export const getAllUsers = async () => {
    try {
        const result = await pool.query("SELECT * FROM users");
        return result.rows;
    } catch (error) {
        console.error("Error fetching users:", error);
        throw error;
    }
};

export const createUser = async (name, email, password) => {
    try {
        console.log("Creating user:", name, email, password);
        const hashedPassword = await bcrypt.hash(password, 10);
        const result = await pool.query(
            "INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING *",
            [name, email, hashedPassword]
        );
        return result.rows[0];
    } catch (error) {
        console.error("Error creating user:", error);
        throw error;
    }
};

export const getUserByEmail = async (email) => {
    try {
        const result = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
        return result.rows[0];
    } catch (error) {
        console.error("Error fetching user by username:", error);
        throw error;
    }
};

export const getUserById = async (userId = 1) => {
    try {
        const result = await pool.query("SELECT * FROM users WHERE user_id = $1", [userId]);
        return result.rows[0];
    } catch (error) {
        console.error("Error fetching user by ID:", error);
        throw error;
    }
}

export const createPerformerRequest = async (userId = 1, stageName,genre, bio, socialMediaLinks,experience,performanceHistory) => {
    try {
        const result = await pool.query(
            "INSERT INTO performerrequests (user_id, stage_name,genre,bio, social_media_links,experience,performance_history) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *",
            [userId, stageName,genre, bio, socialMediaLinks,experience,performanceHistory]
        );
        return result.rows[0];
    } catch (error) {
        console.error("Error creating performer request:", error);
        throw error;
    }
};