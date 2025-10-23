import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const API_KEY = process.env.API_KEY;

async function testGemini() {
  const genAI = new GoogleGenerativeAI(API_KEY);

  // Create model instance
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  try {
    const result = await model.generateContent("Hello Gemini!");
    console.log("✅ API key works! Response:");
    console.log(result.response.text());
  } catch (error) {
    console.error("❌ API key might be invalid or misconfigured.");
    console.error(error);
  }
}

testGemini();
