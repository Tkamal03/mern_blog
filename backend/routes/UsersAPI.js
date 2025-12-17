import express from 'express';
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import Users from '../models/Users.js'
import createToken from '../utils/createToken.js'
import authGuard from '../utils/authMiddleware.js'

const router = express.Router();

//Register User
router.post('/register', async (req, res) => {
    try {
        const username = req.body.username.toLowerCase();
        const email = req.body.email.toLowerCase();
        const password = req.body.password;

        if (!username || !email || !password) {
            res.status(401).send("Please fill all the inputs.");
        }

        const userExists = await Users.findOne({ email });
        if (userExists) res.status(400).send({ message: "User already exists" });

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        const newUser = new Users({ username, email, password: hashedPassword });

        await newUser.save();
        createToken(res, newUser._id);

        res.status(200).json({
            _id: newUser._id,
            username: newUser.username,
            email: newUser.email,
            isAdmin: newUser.isAdmin,
        });

    } catch (error) {
        res.status(400).json({ message: error.message });
        throw new Error("Invalid user data");
    }
});

// Login
router.post('/auth', async (req, res) => {
    try {
        const email = req.body.email.toLowerCase();
        const password = req.body.password;
        const existingUser = await Users.findOne({ email });

        if (existingUser) {
            const isPasswordValid = await bcrypt.compare(password, existingUser.password);

            if (isPasswordValid) {
                createToken(res, existingUser._id);
                res.status(201).json({
                    _id: existingUser._id,
                    username: existingUser.username,
                    email: existingUser.email,
                    isAdmin: existingUser.isAdmin,
                });
                return;
            } else {
                res.status(400).json({ message: "Incorrect password" })
            }
        } else {
            res.status(400).json({ message: "Incorrect username, or that the account doesn't exist in the system" })
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
        throw new Error("Invalid data");
    }

});

//LogOut
router.post('/logout', async (req, res) => {
    res.clearCookie("jwtToken", {
        httpOnly: true,
        secure: process.env.NODE_ENV !== "development",
        sameSite: "strict",
    });
    res.status(200).json({ message: "Logged out successfully" });
});

// will return logged-in user
router.get("/self", authGuard, async (req, res) => {
    try {

        const user = await Users.findById(req.user.userId).select("-password"); // exclude password
        console.log("/self   :   ", req.user, user);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.json(user);
    } catch (error) {
        console.error("❌ Error in /users/self:", error.message);
        res.status(500).json({ message: "Server error" });
    }
});

export default router;