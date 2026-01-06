const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config();

// Initialize Gemini API
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });

exports.generateEmail = async (purpose, recipientName, tone) => {
    const startTime = Date.now();

    try {
        const prompt = `Write a short email to ${recipientName} with the following purpose: "${purpose}". The tone should be ${tone}. Keep it concise and professional.`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text().replace(/\n/g, " ");

        const endTime = Date.now();
        const duration = endTime - startTime;

        return {
            template: text,
            meta: {
                response_time_ms: duration,
                provider: "Gemini 3 Flash Preview"
            }
        };
    } catch (error) {
        console.error("Error calling AI service:", error);
        throw new Error("Failed to generate email template");
    }
};
