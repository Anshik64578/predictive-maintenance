import mongoose from "mongoose";

const SensorSchema = new mongoose.Schema({
  deviceId: String,
  temperature: Number,
  vibration: Number,
  timestamp: { type: Date, default: Date.now }
});

export default mongoose.model("SensorData", SensorSchema);
