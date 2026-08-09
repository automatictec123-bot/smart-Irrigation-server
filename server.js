const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Public folder
app.use(express.static(path.join(__dirname, "public")));

// Home page
app.get("/", (req, res) => {
res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Irrigation control
app.get("/control", (req, res) => {
const device = req.query.device;
const state = req.query.state;

console.log(device + " -> " + state);

res.send(device + " " + state.toUpperCase());
});

app.listen(PORT, () => {
console.log(`Irrigation Server running at http://localhost:${PORT}`);
});