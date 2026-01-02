router.get("/latest", async (req, res) => {
  const data = await SensorData.find().sort({ timestamp: -1 }).limit(10);
  res.json(data);
});
