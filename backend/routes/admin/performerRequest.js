import  { Router } from 'express';
import { getPerformerRequests, updatePerformerRequest } from '../../utils/performerRequest.js';

const router = Router();

router.get("/", async(req, res) => {
    try {
        const performerRequests = await getPerformerRequests();
        res.json(performerRequests);
    } catch (error) {
        console.error("Error retrieving performer requests:", error);
        res.status(500).json({ error: "Failed to retrieve performer requests" });
    }
});

router.put("/:id", async(req, res) => {
    try {
        const { id } = req.params;
        const  performer  = req.body;
        const result = await updatePerformerRequest(id, performer);
        console.log(result);
        res.json(result);
    } catch (error) {
        console.error("Error updating performer request:", error);
        res.status(500).json({ error: "Failed to update performer request" });
    }
});
export default router;