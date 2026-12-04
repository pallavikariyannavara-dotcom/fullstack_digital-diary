const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");

dotenv.config();

const app = express();

app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true
}));

app.use(express.json({ limit: "100kb" }));
app.use(cookieParser());

app.use("/api/auth", require("./routes/auth"));
app.use("/api/entries", require("./routes/entries"));

app.get("/", (req, res) => {
    res.send("Digital Diary API is running!");
});

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected");

        app.listen(process.env.PORT, () => {
            console.log(`Server running on port ${process.env.PORT}`);
        });
    })
    .catch(error => {
        console.error("MongoDB connection failed:", error);
        process.exit(1);
    });