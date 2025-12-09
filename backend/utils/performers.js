import pool from "./database.js";

export const getPerformers = async () => {
    try {
        const result = await pool.query("SELECT * FROM performers");
        return result.rows;
    } catch (error) {
        console.error(error);
    }
};