import mongoose from "mongoose";

const healthUserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    password: { type: String, required: true },
    aadhar: { type: String, required: true, unique: true },
  },
  { collection: "health_users" }
);

export default mongoose.model("HealthUser", healthUserSchema);
