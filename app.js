const express = require("express");

const app = express();
const PORT = 3000;

// Set EJS as the templating engine
app.set("view engine", "ejs");

// Sample user data
const users = [
    {
        name: "Krish",
        email: "krish@example.com",
        age: 21
    },
    {
        name: "Rahul",
        email: "rahul@example.com",
        age: 22
    },
    {
        name: "Priya",
        email: "priya@example.com",
        age: 20
    }
];

// Route to display users
app.get("/users", (req, res) => {
    res.render("users", { users: users });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});