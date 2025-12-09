import { Router } from "express";
import { createUser, getUserByEmail, getUserById, createPerformerRequest } from "../utils/users.js";
import bcrypt from 'bcrypt';

const router = Router();

router.get("/", (req, res) => {
    res.send("users");
});

router.get("/:id", async (req, res) => {
    const { id } = req.params;  
    try {
        const user = await getUserById(id);
        res.json(user);
    } catch (error) {
        console.error("Error fetching user by ID:", error);
        res.status(500).json({ error: "Failed to fetch user by ID" });
    }
}); 
router.post('/register', async(req, res) => {
    const { name, email, password } = req.body;
    await createUser(name, email, password)
        .then((user) => {
            res.status(201).json(user);
        })
        .catch((error) => {
            res.status(500).json({ error: 'Failed to create user' });
        });
});

router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    const user = await getUserByEmail(email);
    if (!user) {
        res.json({
            success: false,
            user : null,
            message: 'User not found' });
        return;
    }
    bcrypt.compare(password, user.password_hash)
        .then((isMatch) => {
            if (isMatch) {
                res.json({
                    success: true,
                    user: user,
                    message: 'Login successful'
                });
            } else {
                res.json({ 
                    success: false, 
                    user: null,
                    message: 'Invalid email or password' });
            }
        })
        .catch((error) => {
            res.json({
                success: false,
                user: null,
                message: 'Failed to compare passwords' });
        });
});

router.post("/performer-registration", async (req, res) => {
    const { stageName, genre, bio, socialMediaLinks, experience, performanceHistory } = req.body;
 console.log(stageName, genre, bio, socialMediaLinks, experience, performanceHistory);
    try {
        await createPerformerRequest(1, stageName, genre, bio, socialMediaLinks, experience, performanceHistory);
        res.status(201).json({ message: "Performer request created successfully" });
    } catch (error) {
        console.error("Error creating performer request:", error);
        res.status(500).json({ error: "Failed to create performer request" });
    }
});

export default router;