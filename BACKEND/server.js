const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const contactRoutes = require("./routes/contactRoutes");


const app = express();


// Connect database
connectDB();


// Middleware
app.use(cors());
app.use(express.json());


// Routes
app.use("/api/contact", contactRoutes);


// Default route
app.get("/", (req, res) => {
    res.send("Portfolio backend is running");
});


// Server port
const PORT = process.env.PORT || 5001;


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});