import { type } from "node:os";
import pool from "./database.js";

export const getPerformerRequests = async () => {
    try {
        const result = await pool.query("SELECT * FROM performerrequests");
        return result.rows;
    } catch (error) {
        console.error("Error retrieving performer requests:", error);
        throw error;
    }
};

export const getPerformerById= async(id) => {
    const performer = await pool.query("SELECT * FROM performers WHERE id = $1", [id]);
    return performer.rows[0];
}
export const updatePerformerRequest = async(id,performer) => {
    const result = await pool.query(`UPDATE performerrequests SET 
        request_status = $1 WHERE request_id = $2`, [performer.request_status,id]);
    return result;
}