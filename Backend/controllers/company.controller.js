import mongoose from "mongoose";
import Company from "../models/company.model.js";
import { uploadFile } from "../utils/uploadFile.js";

export const registerCompany = async (req, res) => {
  try {
    const { name: companyName } = req.body || {};
    const trimmedName = companyName?.trim();

    if (!trimmedName) {
      return res.status(400).json({
        message: "Company name is required",
        success: false,
      });
    }

    const existing = await Company.findOne({ name: trimmedName });
    if (existing) {
      return res.status(409).json({
        message: "Company name already exists",
        success: false,
      });
    }

    const company = await Company.create({
      name: trimmedName,
      userId: req.id,
    });

    return res.status(201).json({
      message: `Company ${trimmedName} registered successfully`,
      company,
      success: true,
    });
  } catch (error) {
    console.error("Error during company registration:", error);
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};

export const getCompanies = async (req, res) => {
  try {
    const companies = await Company.find({ userId: req.id }).sort({
      createdAt: -1,
    });
    return res.status(200).json({ companies, success: true });
  } catch (error) {
    console.error("Error fetching companies:", error);
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};

export const getCompanyById = async (req, res) => {
  try {
    const companyId = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(companyId)) {
      return res.status(400).json({
        message: "Invalid company ID",
        success: false,
      });
    }

    const company = await Company.findOne({
      _id: companyId,
      userId: req.id,
    });

    if (!company) {
      return res.status(404).json({
        message: "Company not found",
        success: false,
      });
    }

    return res.status(200).json({ company, success: true });
  } catch (error) {
    console.error("Error fetching company by ID:", error);
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};

export const updateCompany = async (req, res) => {
  try {
    const companyId = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(companyId)) {
      return res.status(400).json({
        message: "Invalid company ID",
        success: false,
      });
    }

    const { name, description, location, website } = req.body || {};
    const updateData = {};

    if (name !== undefined && name.trim()) updateData.name = name.trim();
    if (description !== undefined) updateData.description = description;
    if (location !== undefined) updateData.location = location;
    if (website !== undefined) updateData.website = website;

    if (req.file) {
      const logoUrl = await uploadFile(req.file);
      if (logoUrl) {
        updateData.logo = logoUrl;
      }
    }

    const company = await Company.findOneAndUpdate(
      { _id: companyId, userId: req.id },
      updateData,
      { new: true }
    );

    if (!company) {
      return res.status(404).json({
        message: "Company not found",
        success: false,
      });
    }

    return res.status(200).json({
      message: "Company updated successfully",
      company,
      success: true,
    });
  } catch (error) {
    console.error("Error updating company:", error);
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};
