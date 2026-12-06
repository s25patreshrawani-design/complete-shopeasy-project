
const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// Open ShopEasy frontend
app.use(express.static(__dirname));

// Test backend
app.get("/api", (req, res) => {
    res.send("ShopEasy backend is working!");
});

// Get products from MySQL
app.get("/api/products", (req, res) => {
    const sql = "SELECT * FROM products";

    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        res.json(results);
    });
});

// Start server
app.listen(3000, () => {
    console.log("ShopEasy server running!");
    console.log("Open http://localhost:3000");
});
