import { GoogleGenAI } from "@google/genai";

const keyStatus = process.env.GEMINI_API_KEY ? "Key exist" : "No key";

console.log(keyStatus);

GoogleGenAI;
