
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dns = require("dns");
const bcrypt = require("bcryptjs");
const Question = require("./models/Question");

dns.setServers(["8.8.8.8", "8.8.4.4"]);

require("dotenv").config();

const User = require("./models/User");

const app = express();

app.use(cors());
app.use(express.json());

// Home API
app.get("/", (req, res) => {
    res.send("Online Quiz System API is Running!");
});

// Student Registration
app.post("/api/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            name,
            email,
            password: hashedPassword
        });

        await newUser.save();

        res.status(201).json({
            message: "Registration successful!"
        });

    } catch (error) {
        res.status(500).json({
            message: "Registration failed"
        });
    }
});


const jwt = require("jsonwebtoken");

// Student Login
app.post("/api/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: "User not found"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid password"
            });
        }

        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.json({
            message: "Login successful!",
            token: token,
            name: user.name
        });

    } catch (error) {
        res.status(500).json({
            message: "Login failed"
        });
    }
});

// Forgot Password - Demo Reset API
app.post("/api/reset-password", async (req, res) => {
    try {
        const { email, newPassword, confirmPassword } = req.body;

        if (!email || !newPassword || !confirmPassword) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (newPassword.length < 6) {
            return res.status(400).json({
                message: "Password must contain at least 6 characters"
            });
        }

        if (newPassword !== confirmPassword) {
            return res.status(400).json({
                message: "Passwords do not match"
            });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                message: "Email not registered"
            });
        }

        user.password = await bcrypt.hash(newPassword, 10);

        await user.save();

        res.json({
            message: "Password reset successful! Please login."
        });

    } catch (error) {
        res.status(500).json({
            message: "Password reset failed"
        });
    }
});


// Get Questions from MongoDB
app.get("/api/questions/:category", async (req, res) => {
    try {
        const category = req.params.category;

        const questions = await Question.find({ category }).select("-__v");

        const shuffledQuestions = questions.sort(() => Math.random() - 0.5);

        res.json({
            category,
            totalQuestions: shuffledQuestions.length,
            questions: shuffledQuestions
        });

    } catch (error) {
        console.error("Fetch Questions Error:", error);
        res.status(500).json({
            message: "Failed to fetch questions"
        });
    }
});


console.log("QUIZ QUESTIONS API ROUTE LOADED");
// Database Connection
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully!");

        app.listen(PORT, () => {
            console.log("Server running on port:", PORT);
        });
    })
    .catch((error) => {
        console.log("MongoDB Connection Failed:", error.message);
    });
