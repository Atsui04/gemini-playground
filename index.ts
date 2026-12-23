import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;

const ai = new GoogleGenAI({});

console.time("gemini-request");

try {
  if (!apiKey) throw new Error("You have no key");

  const interaction = await ai.interactions.create({
    model: "gemini-3.5-flash-lite",
    input: "Explain how AI works in a few words",
    generation_config: {
      thinking_level: "low",
    },
  });

  console.log(interaction.output_text);
} catch (e) {
  if (e instanceof Error) {
    if ("status" in e) {
      if (e.status === 503) {
        console.error("The service is overloaded. Please try again later.");
      } else if (e.status === 429) {
        console.error("Request limit exceeded.");
      } else if (e.status === 401) {
        console.error("Invalid API key. Check GEMINI_API_KEY in .env");
      } else {
        console.error(`Something went wrong: ${e.status} ${e.message}`);
      }
    } else {
      console.error(e.message);
    }
  } else {
    console.error("Something went wrong.");
  }

  process.exitCode = 1;
}

console.timeEnd("gemini-request");
