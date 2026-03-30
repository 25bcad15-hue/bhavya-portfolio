console.log("Server file is running...");
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

app.post("/send-message", (req, res) => {
    const { name, email, message } = req.body;

    const sql = "INSERT INTO messages (name, email, message) VALUES (?, ?, ?)";
    db.query(sql, [name, email, message], (err, result) => {
        if (err) return res.send(err);
        res.send({ message: "Saved!" });
    });
});

app.get("/messages", (req, res) => {
    db.query("SELECT * FROM messages", (err, result) => {
        if (err) return res.send(err);
        res.send(result);
    });
});

app.listen(3001, () => {
    console.log("Server running on http://localhost:3001");
});