const AlertSchema = new mongoose.Schema({
  deviceId: String,
  message: String,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Alert", AlertSchema);
