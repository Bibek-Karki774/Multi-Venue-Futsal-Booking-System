const bcrypt = require("bcrypt");
const User = require("../models/User");

const register = async ({ fullName, email, phone, password, role }) => {
  const cleanEmail = email.toLowerCase();

  const existing = await User.findOne({ email: cleanEmail });
  if (existing) {
    const err = new Error("Email already registered.");
    err.status = 400;
    throw err;
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  await User.create({
    fullName,
    email: cleanEmail,
    phone,
    role: role || "player",
    hashedPassword,
    verification:
      role === "venueOwner" ? { status: "pending" } : undefined,
  });

  return { message: "Account created successfully." };
};




const login = async ({ email, password }) => {
  const user = await User.findOne({ email: email.toLowerCase() }).select(
    "+hashedPassword"
  );
  if (!user) {
    const err = new Error("Invalid email or password.");
    err.status = 401;
    throw err;
  }

  const isMatch = await bcrypt.compare(password, user.hashedPassword);
  if (!isMatch) {
    const err = new Error("Invalid email or password.");
    err.status = 401;
    throw err;
  }

  return {
    message: "Login successful.",
    user: { fullName: user.fullName, email: user.email, role: user.role },
  };
};

module.exports = { register, login };

