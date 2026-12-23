import { GoogleGenAI } from "@google/genai";

const keyStatus = process.env.GEMINI_API_KEY ? "Key exist" : "No key";

console.log(keyStatus);

const ai = new GoogleGenAI({});

console.time("gemini-request");

const interaction = await ai.interactions.create({
  model: "gemini-3.8-flash",
  input: "Explain how AI works in a few words",
  generation_config: {
    thinking_level: "low",
  },
});

console.log(interaction.output_text);

console.timeEnd("gemini-request");
