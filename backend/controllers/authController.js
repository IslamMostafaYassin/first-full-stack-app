import User from "../models/user.js";
import AppError from "../util/AppError.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

async function register(req, res) {
  const { name, email, password } = req.body;
  const formattedName = name.trim();
  const formattedEmail = email.trim().toLowerCase();

  if (!formattedName || !formattedEmail || !password) {
    throw new AppError(400, "invalid input");
  }

  const userFound = await User.findOne({ email: formattedEmail });
  if (userFound) {
    throw new AppError(400, "email already in use");
  }
  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = new User({
    name: formattedName,
    email: formattedEmail,
    password: hashedPassword,
  });
  await newUser.save();

  const token = jwt.sign({ userId: newUser._id }, process.env.JWT_SECRET_KEY, {
    expiresIn: "15m",
  });

  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "none",
    maxAge: 15 * 60 * 1000,
  });

  res.status(201).send({ success: true, message: "register successful" });
}

async function login(req, res) {
  for (let i = 0; i < 10e7; i++) {}
  const { email, password } = req.body;
  const formattedEmail = email.trim().toLowerCase();

  if (!formattedEmail || !password) {
    throw new AppError(400, "invalid input");
  }

  const user = await User.findOne({ email: formattedEmail });

  if (!user) {
    throw new AppError(400, "invalid credentials");
  }
  const correctPassword = await bcrypt.compare(password, user.password);
  if (!correctPassword) {
    throw new AppError(400, "invalid credentials");
  }

  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET_KEY, {
    expiresIn: "15m",
  });

  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "none",
    maxAge: 15 * 60 * 1000,
  });
  res.send({ success: true, message: "login successful" });
}

export { register, login };
