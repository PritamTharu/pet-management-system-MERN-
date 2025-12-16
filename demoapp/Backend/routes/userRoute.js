import express from 'express'
import User from '../model/User.js';
import bcrypt from "bcrypt";
import jwt from 'jsonwebtoken'

const router = express.Router()

router.post('/register', async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({
            message: "Email and password are required",
        });
    }
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        return res.status(409).json({
            message: "User already exists",
        });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const data = new User({
        email: email,
        password: hashedPassword
    })
    try {
        const dataToSave = await data.save();
        res.status(200).json(dataToSave);
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
})


router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required",
            });
        }
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password",
            });
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({
                message: "Invalid email or password",
            });
        }
        const token = jwt.sign({ userId: user._id, isAdmin: user.isAdmin }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.cookie('token', token, {
            httpOnly: true,
            secure: false,
            sameSite: 'lax',
            path: "/",
            expires: new Date(Date.now() + 3600000)
        });
        return res.status(200).json({
            message: "Login successful",
            user: { email: user.email },
        });

    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
})

router.get("/verifytoken", async (req, res) => {
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({ message: "No token" });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        return res.status(200).json({ valid: true });
    } catch {
        return res.status(401).json({ message: "Invalid token" });
    }
});


router.post("/forgot-password", async (req, res) => {
    const { email } = req.body;
    if (!email) {
        return res.status(400).json({ message: "Email is required" });
    }
    const user = await User.findOne({ email });
    if (!user) {
        return res.status(200).json({
            message: "If the email exists, a reset link has been sent to email",
        });
    }
    const resetToken = crypto.randomBytes(32).toString("hex");
    const hashedToken = crypto
        .createHash("sha256")
        .update(resetToken)
        .digest("hex");

    user.resetPasswordToken = hashedToken;
    user.resetPasswordExpires = Date.now() + 15 * 60 * 1000;
    await user.save();

    const resetUrl = `http://localhost:5173/reset-password/${resetToken}`;

    const html = `
    <div style="font-family: Arial, sans-serif;">
      <h2>Password Reset Request</h2>
      <p>You requested to reset your password.</p>
      <p>This link will expire in <strong>15 minutes</strong>.</p>
      <a 
        href="${resetUrl}"
        style="
          display:inline-block;
          padding:12px 20px;
          background:#667eea;
          color:#fff;
          border-radius:6px;
          text-decoration:none;
          margin-top:10px;
        "
      >
        Reset Password
      </a>
      <p style="margin-top:20px;">
        If you didn’t request this, please ignore this email.
      </p>
    </div> `

    await sendEmail({
        to: user.email,
        subject: "Reset your password",
        html,
    });

    return res.status(200).json({
        message: "Password reset link sent",
    });
});

router.post("/logout", (req, res) => {    
    try {
        res.clearCookie("token", {
        httpOnly: true,
        sameSite: "lax",
        secure: false,
    });
    res.status(200).json({ message: "Logged out" });
    } catch (error) {
        res.status(500).json({message: "Error Occured"})
    }
});


export default router;
