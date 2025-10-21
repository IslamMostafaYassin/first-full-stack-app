import mongoose from "mongoose";

import logError from "../util/errorLogger.js";

async function connectToDB() {
  try {
    await mongoose.connect(process.env.DB_URI);
    console.log("db connected");
  } catch (err) {
    logError(err, "connectToDB");
    process.exit(1);
  }
}

export default connectToDB;
