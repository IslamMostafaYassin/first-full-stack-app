import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowerCase: true,
      maxLength: 300,
    },
    name: {
      type: String,
      required: true,
      trim: true,
      maxLength: 300,
    },
    password: {
      type: String,
      required: true,
      maxLength: 300,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    verifyOtp: {
      type: Number,
      default: null,
    },
    verifyOtpExpAt: {
      type: Date,
      default: null,
    },
    resetOtp: {
      type: Number,
      default: null,
    },
    resetOtpExpAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

const User = mongoose.models.User || mongoose.model("User", userSchema);

export default User;
