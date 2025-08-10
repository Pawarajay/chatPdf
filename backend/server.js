const express = require("express");
const cors = require("cors");
const multer = require("multer");
const fs = require("fs");
const path = require("path");
const Fuse = require("fuse.js");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Create uploads folder if it doesn't exist
if (!fs.existsSync(path.join(__dirname, "uploads"))) {
  fs.mkdirSync(path.join(__dirname, "uploads"));
}

// Multer storage config for multiple PDFs
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

// Load stored answers
function loadAnswers() {
  try {
    return JSON.parse(fs.readFileSync("answers.json", "utf-8"));
  } catch {
    return [];
  }
}

// Upload multiple PDFs
app.post("/upload", upload.array("pdfs", 20), (req, res) => {
  if (!req.files || req.files.length === 0) {
    return res.status(400).json({ error: "No files uploaded" });
  }
  const uploadedFiles = req.files.map((file) => ({
    fileName: file.filename,
    url: `/uploads/${file.filename}`,
  }));
  res.json({ message: "PDFs uploaded successfully", files: uploadedFiles });
});

// Ask question — fuzzy match
app.post("/ask", (req, res) => {
  const { question } = req.body;
  if (!question) {
    return res.status(400).json({ error: "Question is required" });
  }

  const answers = loadAnswers();
  const fuse = new Fuse(answers, {
    keys: ["question"],
    threshold: 0.4,
    ignoreLocation: true,
  });

  const results = fuse.search(question);
  if (results.length > 0) {
    res.json({ answer: results[0].item.answer });
  } else {
    res.json({ answer: "Sorry, I don't have an answer for that." });
  }
});

app.listen(PORT, () => {
  console.log(` Backend running at http://localhost:${PORT}`);
});
