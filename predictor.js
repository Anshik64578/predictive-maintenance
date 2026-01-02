import OpenAI from "openai";
import Alert from "../models/Alert.js";

const openai = new OpenAI({ apiKey: process.env.OPENAI_KEY });

export default async function runPrediction(data) {
  const prompt = `
  Temperature: ${data.temperature}
  Vibration: ${data.vibration}
  Predict failure risk (Low, Medium, High) and health score out of 100.
  `;

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }]
  });

  const result = response.choices[0].message.content;

  if (result.includes("High")) {
    await Alert.create({
      deviceId: data.deviceId,
      message: "High failure risk detected"
    });
  }
}
