const express = require("express");
const path = require("path")
const app = express();
const PORT = process.env.PORT || 3000;
const Database = require("better-sqlite3");
const db = new Database("groupes.db");

app.use(express.json());

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"))
})

db.prepare(`
CREATE TABLE IF NOT EXISTS saved (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    leader TEXT,
    groupe TEXT,
    phone TEXT,
    time TEXT DEFAULT CURRENT_TIMESTAMP
)
`).run();

app.post("/groupe_info", (req, res) => {
    const { leader, groupe, phone } = req.body;

    if (!leader || !groupe || !phone) {
        return res.send("empty");
    }

    if (groupe.length < 3 || phone.length < 3) {
        return res.send("short");
    }

    const found = db.prepare("SELECT * FROM saved WHERE leader = ?").get(leader);

    if (found) {
        return res.send("exists");
    }

    try {
        db.prepare("INSERT INTO saved (leader, groupe, phone) VALUES (?, ?, ?)")
          .run(leader, groupe, phone);

        return res.send("saved");
    } catch (err) {
        return res.send("error");
    }
});

app.get("/school-db", (req, res) => {
    if (req.query.key !== "zbd6767") {
        return res.status(403).send("no access");
    }

    const rows = db.prepare("SELECT * FROM saved").all();
    res.json(rows);
});

app.use(express.static(path.join(__dirname, "public")))

app.listen(PORT, () => console.log(`server has been made on port ${PORT}`))