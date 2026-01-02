import mqtt from "mqtt";
import SensorData from "./models/SensorData.js";
import runPrediction from "./ai/predictor.js";

const client = mqtt.connect("mqtt://broker.hivemq.com");

client.on("connect", () => {
  client.subscribe("iot/sensors");
});

client.on("message", async (topic, message) => {
  const data = JSON.parse(message.toString());

  const saved = await SensorData.create(data);
  await runPrediction(saved);
});
