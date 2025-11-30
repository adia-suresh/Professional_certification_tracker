const express = require("express");
const app = express();
const cors = require("cors");
const multer = require("multer");
const path = require("path");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const fs = require("fs");

// Create uploads folder if missing
const uploadPath = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath);
}

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

const User = require("./models/User");
const Certification = require("./models/Certification");

// JWT SECRET
const SECRET = "MY_SUPER_SECRET";


// ------------------ MONGO CONNECT ------------------
mongoose
  .connect("mongodb+srv://adiasureshk:adia12345@cluster0.sqqpd05.mongodb.net/certifications")
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch((err) => console.log("MongoDB Error:", err));


// ------------------ REGISTER ------------------
app.post("/register", async (req, res) => {
  const { name, email, password, role } = req.body;

  try {
    let existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ error: "User already exists" });

    const hashedPass = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      password: hashedPass,
      role,
    });

    await user.save();
    res.json({ message: "Registered successfully" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ------------------ LOGIN ------------------
app.post("/login", async (req, res) => {
  const { email, password, role } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ error: "Invalid email" });

  if (user.role !== role)
    return res.status(400).json({ error: "Role mismatch" });

  const validPass = await bcrypt.compare(password, user.password);
  if (!validPass) return res.status(400).json({ error: "Invalid password" });

  const token = jwt.sign({ id: user._id, role: user.role }, SECRET, {
    expiresIn: "1h",
  });

  app.post("/add", upload.single("file"), async (req, res) => {
  console.log("BODY:", req.body);  // ⭐

  if (!req.file) return res.status(400).json({ error: "No file uploaded" });

  const cert = new Certification({
    title: req.body.title,
    issuer: req.body.issuer,
    date: req.body.date,
    file: req.file.filename,
    userId: req.body.userId,
  });

  await cert.save();
  res.json({ message: "Certificate Added" });
});


  res.json({
    message: "Login successful",
    token,
    role: user.role,
    name: user.name,
    userId: user._id,
  });
});


// ------------------ FILE UPLOAD (MULTER) ------------------
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadPath),
  filename: (req, file, cb) =>
    cb(null, Date.now() + path.extname(file.originalname)),
});

const upload = multer({ storage });


// ------------------ ADD CERTIFICATE ------------------
app.post("/add", upload.single("file"), async (req, res) => {
  try {
    if (!req.file)
      return res.status(400).json({ error: "No file uploaded" });

    const cert = new Certification({
      title: req.body.title,
      issuer: req.body.issuer,
      date: req.body.date,
      file: req.file.filename,
      userId: req.body.userId,   // REQUIRED
    });

    await cert.save();
    res.json({ message: "Certificate Added" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ------------------ USER CERTIFICATES ------------------
app.get("/certifications/:userId", async (req, res) => {
  try {
    const certs = await Certification.find({ userId: req.params.userId });
    res.json(certs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ------------------ ADMIN: ALL CERTIFICATES ------------------
app.get("/admin/certifications", async (req, res) => {
  try {
    const allCerts = await Certification.find();
    res.json(allCerts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ------------------ ADMIN: STATS (Users + Certificates) ------------------
app.get("/stats", async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalCerts = await Certification.countDocuments();

    res.json({ totalUsers, totalCerts });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ------------------ ADMIN: GET ALL USERS ------------------
app.get("/admin/users", async (req, res) => {
  try {
    const users = await User.find({}, "name email role _id");
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ------------------ START SERVER ------------------
app.listen(5000, () => console.log("Server running at 5000"));
