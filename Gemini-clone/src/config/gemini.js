import { GoogleGenerativeAI } from "@google/generative-ai";

// Apni API key yaha rakho (better: .env file use karo)
const genAI = new GoogleGenerativeAI("AIzaSyAjKMmmfcgO79gQJjBeIWDQKxuVwu-Toek");

async function runChat(userPrompt) {
  // Model initialize karo
  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

  // Response generate karo
  const result = await model.generateContent(userPrompt);

  // Output
  console.log(result.response.text());
  
  return result.response.text(); // agar kahin aur use karna ho
}

export default runChat;

