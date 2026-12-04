const express = require("express");
const Entry = require("../models/Entry");
const auth = require("../middleware/auth");

const router = express.Router();

// GET ALL ENTRIES
router.get("/", auth, async (req, res) => {
    try {
        const entries = await Entry.find({
            user: req.user.id
        }).sort({ date: -1 });

        res.json(entries);
    } catch (error) {
        res.status(500).json({ message: "Could not load entries" });
    }
});

// ADD ENTRY
router.post("/", auth, async (req, res) => {
    try {
        const { title, content, mood } = req.body;

        if (!title?.trim() || !content?.trim()) {
            return res.status(400).json({
                message: "Title and content are required"
            });
        }

        const entry = await Entry.create({
            user: req.user.id,
            title,
            content,
            mood
        });

        res.status(201).json(entry);
    } catch (error) {
        res.status(500).json({ message: "Could not save entry" });
    }
});

// UPDATE ENTRY
router.put("/:id", auth, async (req, res) => {
    try {
        const entry = await Entry.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id
            },
            {
                title: req.body.title,
                content: req.body.content,
                mood: req.body.mood
            },
            { new: true, runValidators: true }
        );

        if (!entry) {
            return res.status(404).json({
                message: "Entry not found"
            });
        }

        res.json(entry);
    } catch (error) {
        res.status(500).json({ message: "Update failed" });
    }
});

// DELETE ENTRY
router.delete("/:id", auth, async (req, res) => {
    try {
        const entry = await Entry.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!entry) {
            return res.status(404).json({
                message: "Entry not found"
            });
        }

        res.json({ message: "Entry deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Delete failed" });
    }
});

module.exports = router;