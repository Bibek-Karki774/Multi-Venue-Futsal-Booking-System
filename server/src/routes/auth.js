const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const upload = require("../middlewares/upload");
const auth = require("../middlewares/auth");


router.post("/register", upload.single("document"), authController.register);
router.post("/login", authController.login);
router.get("/me", auth, authController.getMe);
router.post("/logout", authController.logout);


module.exports = router;