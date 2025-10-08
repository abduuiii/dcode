const express = require('express');
const session = require('express-session');
const cors = require('cors');
const mongoose = require('mongoose');
const User = require('./models/user.model');
const { authMiddleware } = require('./middlewares/auth.middleware');

const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(express.json());

app.use(session({
  secret: "top Secret",
  saveUninitialized: false,
  resave: false,
  cookie: {
    secure: false,  // set to true if you use HTTPS
    httpOnly: true,
    sameSite: 'lax'
  }
}));

app.post('/api/register', async (req, res) => {
  try {
    const { email, password, role } = req.body;
    const user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ success: false, message: "User already exists" });
    }

    const newUser = await User.create({ email, password, role });
    res.status(200).json({ success: true, message: "User created successfully" });
  } catch (error) {
    res.status(500).json({ success: false, err: error });
  }
});

app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ success: false, message: "User not found" });
    }

    if (password !== user.password) {
      return res.status(400).json({ success: false, message: "Password mismatch" });
    }

    req.session.user = { id: user._id };
    res.status(200).json({ success: true, message: "User successfully logged in", role : user.role });
  } catch (error) {
    res.status(500).json({ success: false, err: error });
  }
});

app.get('/api/get-role', authMiddleware, async (req, res) => {
  try {
    const user = req.user;
    res.status(200).json({ success: true, role: user.role });
  } catch (error) {
    res.status(500).json({ success: false, err: error });
  }
});

app.listen(5000, async () => {
  console.log("Server running on port 5000");
  await mongoose.connect('mongodb+srv://admin:admin@cluster0.o8mukiy.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0')
    .then(() => console.log("Mongo connected"))
    .catch((err) => console.log("Error Occured: " + err));
});
