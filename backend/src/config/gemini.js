const { GoogleGenerativeAI } = require("@google/generative-ai");

if (!process.env.GEMINI_API_KEY) {
  throw new Error("❌ GEMINI_API_KEY manquante");
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const generateText = async (prompt) => {
  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash", // ✅ SDK ONLY
  });

  const result = await model.generateContent(prompt);
  return result.response.text();
};

module.exports = { generateText };
