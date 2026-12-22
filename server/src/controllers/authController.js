const authService = require("../services/auth");

const register = async (req, res) => {
  try {
    const { fullName, email, phone, password, role, venueName, venueAddress, venueCity, venuePhone } = req.body;

    if (!fullName || !email || !phone || !password) {
      return res.status(400).json({ message: "All fields are required." });
    }

    if (role === "venueOwner" && !req.file) {
      return res.status(400).json({ message: "Proof document is required." });
    }

    if (role === "venueOwner" && (!venueName || !venueAddress || !venueCity || !venuePhone)) {
      return res.status(400).json({ message: "Venue details are required." });
    }

    const document = req.file
      ? {
          path: req.file.path,
          originalName: req.file.originalname,
          mimeType: req.file.mimetype,
          size: req.file.size,
          uploadedAt: new Date(),
        }
      : undefined;

    const result = await authService.register({
      fullName,
      email,
      phone,
      password,
      role,
      document,
      venueName,
      venueAddress,
      venueCity,
      venuePhone,
    });
    res.status(201).json(result);
  } catch (err) {
    res.status(err.status || 500).json({ message: err.message });
  }
};




const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required." });
    }
    const result = await authService.login({ email, password });
    res.cookie("token", result.token, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    res.status(200).json({ message: result.message, user: result.user });
  } catch (err) {
    res.status(err.status || 500).json({ message: err.message });
  }
};


const getMe = async (req, res) => {
  try {
    const user = await authService.getMe(req.user.id);
    res.status(200).json({ user });
  } catch (err) {
    res.status(err.status || 500).json({ message: err.message });
  }
};



const logout = (req, res) => {
  res.clearCookie("token", { httpOnly: true});
  res.status(200).json({ message: "Signed out." });
};


module.exports = { register, login, getMe, logout };
