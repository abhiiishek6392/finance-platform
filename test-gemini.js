const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();

async function testGemini() {
  console.log("1. Checking API Key...");
  if (!process.env.GEMINI_API_KEY) {
    console.error("❌ Error: GEMINI_API_KEY is missing from .env file");
    return;
  }
  console.log("   API Key found.");

  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

  console.log("2. Testing Model: gemini-1.5-flash...");
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent("Hello, are you working?");
    const response = await result.response;
    console.log("✅ Success! Model responded:", response.text());
  } catch (error) {
    console.error("❌ Model Failed:", error.message);
    
    // Fallback test to list available models
    console.log("\n3. Listing available models for your API key...");
    try {
        // This relies on the internal fetching mechanism, if this fails, the key/connection is wrong
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.GEMINI_API_KEY}`);
        const data = await response.json();
        if (data.models) {
            console.log("   Available Models:");
            data.models.forEach(m => console.log(`   - ${m.name}`));
        } else {
            console.log("   No models listed. Response:", data);
        }
    } catch (listError) {
        console.error("   Failed to list models:", listError.message);
    }
  }
}

testGemini();