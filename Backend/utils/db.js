import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

let mongoServer;
let retryTimer = null;

const connectDB = async () => {
  try {
    let mongoURI = process.env.MONGO_URI;

    if (!mongoURI) {
      if (process.env.NODE_ENV === "production") {
        throw new Error(
          "MONGO_URI environment variable is not set in production."
        );
      }
      if (!mongoServer) {
        mongoServer = await MongoMemoryServer.create();
        console.log("Using in-memory MongoDB for local development.");
      }
      mongoURI = mongoServer.getUri();
    }

    await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 10000,
    });
    console.log("MongoDB Connected...");

    if (retryTimer) {
      clearTimeout(retryTimer);
      retryTimer = null;
    }
    return true;
  } catch (error) {
    console.error("Error connecting to MongoDB:", error.message);
    if (process.env.MONGO_URI) {
      console.error(
        "Tip: If using MongoDB Atlas on Render, add 0.0.0.0/0 to Atlas Network Access (IP Whitelist) and verify MONGO_URI."
      );
      // Retry in background so the server stays bound to PORT and auto-recovers once Atlas allows access
      if (!retryTimer) {
        retryTimer = setTimeout(() => {
          retryTimer = null;
          connectDB();
        }, 10000);
      }
      return false;
    }
    process.exit(1);
  }
};

export default connectDB;
