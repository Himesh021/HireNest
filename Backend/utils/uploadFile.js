import cloudinary from "./cloud.js";
import getDataUri from "./datauri.js";

/**
 * Upload a multer memory file to Cloudinary when configured, or fall back
 * to a data URI string in local development when Cloudinary keys are absent.
 */
export const uploadFile = async (file) => {
  if (!file) return null;

  const fileUri = getDataUri(file);
  const hasCloudinary =
    Boolean(process.env.CLOUD_NAME) &&
    Boolean(process.env.CLOUD_API) &&
    Boolean(process.env.API_SECRET);

  if (!hasCloudinary) {
    return fileUri.content;
  }

  try {
    const response = await cloudinary.uploader.upload(fileUri.content, {
      resource_type: "auto",
    });
    return response.secure_url;
  } catch (error) {
    console.warn("Cloudinary upload failed, falling back to data URI:", error.message);
    return fileUri.content;
  }
};
