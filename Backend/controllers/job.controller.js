import mongoose from "mongoose";
import Job from "../models/job.model.js";
import Company from "../models/company.model.js";

export const postJob = async (req, res) => {
  try {
    const {
      title,
      description,
      requirements,
      salary,
      location,
      jobType,
      experience,
      position,
      companyId,
    } = req.body || {};
    const userId = req.id;

    if (!userId) {
      return res.status(401).json({
        message: "Unauthorized",
        success: false,
      });
    }

    if (
      !title ||
      !description ||
      !requirements ||
      !companyId ||
      !location ||
      salary === undefined ||
      salary === "" ||
      !jobType ||
      position === undefined ||
      position === "" ||
      experience === undefined ||
      experience === ""
    ) {
      return res.status(400).json({
        message: "All fields are required",
        success: false,
      });
    }

    if (!mongoose.Types.ObjectId.isValid(companyId)) {
      return res.status(400).json({
        message: "Invalid company ID",
        success: false,
      });
    }

    const company = await Company.findOne({ _id: companyId, userId });
    if (!company) {
      return res.status(404).json({
        message: "Company not found for this recruiter",
        success: false,
      });
    }

    const numericSalary = Number(salary);
    if (Number.isNaN(numericSalary) || numericSalary < 0) {
      return res.status(400).json({
        message: "Salary must be a valid non-negative number",
        success: false,
      });
    }

    const requirementsList = Array.isArray(requirements)
      ? requirements.map((r) => String(r).trim()).filter(Boolean)
      : String(requirements)
          .split(",")
          .map((r) => r.trim())
          .filter(Boolean);

    const job = await Job.create({
      title: String(title).trim(),
      description: String(description).trim(),
      requirements: requirementsList,
      salary: numericSalary,
      location: String(location).trim(),
      jobType: String(jobType).trim(),
      experience: String(experience).trim(),
      position: String(position).trim(),
      company: companyId,
      created_by: userId,
    });

    return res.status(201).json({
      message: "Job posted successfully",
      job,
      success: true,
    });
  } catch (error) {
    console.error("Error posting job:", error);
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};

export const getAllJobs = async (req, res) => {
  try {
    const keyword = (req.query.keyword || "").trim();
    const query = keyword
      ? {
          $or: [
            { title: { $regex: keyword, $options: "i" } },
            { description: { $regex: keyword, $options: "i" } },
            { location: { $regex: keyword, $options: "i" } },
            { jobType: { $regex: keyword, $options: "i" } },
            { requirements: { $regex: keyword, $options: "i" } },
            { position: { $regex: keyword, $options: "i" } },
          ],
        }
      : {};

    const jobs = await Job.find(query)
      .populate({ path: "company" })
      .sort({ createdAt: -1 });

    return res.status(200).json({
      jobs,
      success: true,
    });
  } catch (error) {
    console.error("Error fetching jobs:", error);
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};

export const getJobsById = async (req, res) => {
  try {
    const jobId = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(jobId)) {
      return res.status(400).json({
        message: "Invalid job ID",
        success: false,
      });
    }

    const job = await Job.findById(jobId)
      .populate({ path: "company" })
      .populate({
        path: "applications",
        populate: {
          path: "applicant",
          select: "_id",
        },
      });

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
        success: false,
      });
    }

    return res.status(200).json({
      job,
      success: true,
    });
  } catch (error) {
    console.error("Error fetching job by ID:", error);
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};

export const getAdminJobs = async (req, res) => {
  try {
    const adminId = req.id;
    const jobs = await Job.find({ created_by: adminId })
      .populate({ path: "company" })
      .sort({ createdAt: -1 });

    return res.status(200).json({
      jobs,
      success: true,
      status: true,
    });
  } catch (error) {
    console.error("Error fetching jobs by admin:", error);
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};
