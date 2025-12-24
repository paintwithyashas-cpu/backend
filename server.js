const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

// To store form submissions in memory (optional: can use database later)
let submissions = [];

// Contact form endpoint
app.post("/", (req, res) => {
  const data = req.body;

  if (!data || !data.type) {
    return res.status(400).json({ message: "Invalid request" });
  }

  if (data.type === "contact") {
    console.log("Contact Form:", data);
    submissions.push({ type: "contact", data });
    return res.status(200).json({ message: "Contact received" });
  }

  if (data.type === "shipping") {
    console.log("Shipping Form:", data);
    submissions.push({ type: "shipping", data });
    return res.status(200).json({ message: "Shipping received" });
  }

  return res.status(400).json({ message: "Unknown type" });
});

// Test endpoint
app.get("/", (req, res) => {
  res.send("Yash Art Backend is running 🎨");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
