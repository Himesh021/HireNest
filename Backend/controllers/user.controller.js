import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { uploadFile } from "../utils/uploadFile.js";

const sanitizeUser = (user) => ({
  _id: user._id,
  fullname: user.fullname,
  email: user.email,
  phoneNumber: user.phoneNumber,
  role: user.role,
  profile: user.profile,
  createdAt: user.createdAt,
  updatedAt: user.updatedAt,
});

const cookieOptions = () => {
  const isProd = process.env.NODE_ENV === "production";
  return {
    maxAge: 24 * 60 * 60 * 1000,
    httpOnly: true,
    sameSite: isProd ? "none" : "lax",
    secure: isProd,
  };
};

export const register = async (req, res) => {
  try {
    const { fullname, email, phoneNumber, password, role, pancard, adharcard } =
      req.body || {};

    if (!fullname || !email || !phoneNumber || !password || !role) {
      return res.status(400).json({
        message: "Full name, email, phone number, password, and role are required",
        success: false,
      });
    }

    if (!["Student", "Recruiter"].includes(role)) {
      return res.status(400).json({
        message: "Invalid role selected",
        success: false,
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const normalizedPhone = phoneNumber.trim();

    const existingUser = await User.findOne({
      $or: [{ email: normalizedEmail }, { phoneNumber: normalizedPhone }],
    });
    if (existingUser) {
      return res.status(409).json({
        message: "User with this email or phone number already exists",
        success: false,
      });
    }

    const cleanAdhar = adharcard?.trim();
    const cleanPan = pancard?.trim();

    if (cleanAdhar && (await User.findOne({ adharcard: cleanAdhar }))) {
      return res
        .status(409)
        .json({ message: "Aadhaar already exists", success: false });
    }

    if (cleanPan && (await User.findOne({ pancard: cleanPan }))) {
      return res
        .status(409)
        .json({ message: "PAN already exists", success: false });
    }

    const profilePhotoUrl = await uploadFile(req.file);
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      fullname: fullname.trim(),
      email: normalizedEmail,
      phoneNumber: normalizedPhone,
      ...(cleanPan ? { pancard: cleanPan } : {}),
      ...(cleanAdhar ? { adharcard: cleanAdhar } : {}),
      password: hashedPassword,
      role,
      profile: {
        profilePhoto: profilePhotoUrl || "",
      },
    });

    return res.status(201).json({
      message: "Account created successfully",
      success: true,
      user: sanitizeUser(newUser),
    });
  } catch (error) {
    console.error("Error during register:", error);

    if (error?.code === 11000) {
      const duplicateField = Object.keys(error.keyPattern || {})[0] || "field";
      return res.status(409).json({
        message: `${duplicateField} already exists`,
        success: false,
      });
    }

    return res.status(500).json({
      message: error?.message || "Internal server error",
      success: false,
    });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password, role } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
        success: false,
      });
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() });
    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password",
        success: false,
      });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Invalid email or password",
        success: false,
      });
    }

    if (role && user.role !== role) {
      return res.status(403).json({
        message: `User does not have the ${role} role`,
        success: false,
      });
    }

    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    const safeUser = sanitizeUser(user);

    return res
      .status(200)
      .cookie("token", token, cookieOptions())
      .json({
        message: `Welcome back ${safeUser.fullname}`,
        user: safeUser,
        token,
        success: true,
      });
  } catch (error) {
    console.error("Error during user login:", error);
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};

export const logout = async (req, res) => {
  try {
    const isProd = process.env.NODE_ENV === "production";
    return res
      .status(200)
      .cookie("token", "", {
        httpOnly: true,
        sameSite: isProd ? "none" : "lax",
        secure: isProd,
        maxAge: 0,
      })
      .json({
        message: "Logged out successfully",
        success: true,
      });
  } catch (error) {
    console.error("Error during user logout:", error);
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const { fullname, email, phoneNumber, bio, skills } = req.body || {};
    const file = req.file;

    const user = await User.findById(req.id);
    if (!user) {
      return res.status(404).json({
        message: "User not found",
        success: false,
      });
    }

    if (!user.profile) {
      user.profile = {};
    }

    if (fullname) user.fullname = fullname.trim();
    if (email) user.email = email.trim().toLowerCase();
    if (phoneNumber) user.phoneNumber = phoneNumber.trim();
    if (bio !== undefined) user.profile.bio = bio;

    if (skills !== undefined) {
      user.profile.skills = skills
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
    }

    if (file) {
      const uploadedUrl = await uploadFile(file);
      if (uploadedUrl) {
        user.profile.resume = uploadedUrl;
        user.profile.resumeOriginalname = file.originalname;
      }
    }

    await user.save();

    return res.status(200).json({
      message: "Profile updated successfully",
      success: true,
      user: sanitizeUser(user),
    });
  } catch (error) {
    console.error("Error during profile update:", error);
    if (error?.code === 11000) {
      const duplicateField = Object.keys(error.keyPattern || {})[0] || "field";
      return res.status(409).json({
        message: `${duplicateField} already exists`,
        success: false,
      });
    }
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};
