const bcrypt = require("bcrypt");
const User = require("../models/User");
const jwt = require("jsonwebtoken");
const Venue = require("../models/Venue");

const register = async ({ fullName, email, phone, password, role, document, venueName, venueAddress, venueCity, venuePhone }) => {
  const cleanEmail = email.toLowerCase();

  const existing = await User.findOne({ email: cleanEmail });
  if (existing) {
    const err = new Error("Email already registered.");
    err.status = 400;
    throw err;
  }

  const hashedPassword = await bcrypt.hash(password, 10);

 const user = await User.create({
  fullName,
  email: cleanEmail,
  phone,
  role: role || "player",
  hashedPassword,
  verification:
    role === "venueOwner" ? { status: "pending", document } : undefined,
});

if (role === "venueOwner") {
  await Venue.create({
    name: venueName,
    address: venueAddress,
    city: venueCity,
    phone: venuePhone,
    owner: user._id,
  });
}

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

  const token = jwt.sign(
  { id: user._id, role: user.role },
  process.env.JWT_SECRET,
  { expiresIn: "7d" }
);

  return {
    message: "Login successful.",
    token,
    user: { fullName: user.fullName, email: user.email, role: user.role },
  };
};



const getMe = async (id) => {
  const user = await User.findById(id);
  if (!user) {
    const err = new Error("User not found.");
    err.status = 404;
    throw err;
  }
  return { fullName: user.fullName, email: user.email, role: user.role };
};

module.exports = { register, login, getMe };

