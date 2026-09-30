const { GoogleGenAI } = require("@google/genai");
const pool = require("../config/db");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const askAI = async (req, res) => {
    try {
        const { student_id, prompt } = req.body;

        if (!student_id || !prompt) {
            return res.status(400).json({
                message: "Student ID and prompt are required"
            });
        }

        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: prompt,
            config: {
                systemInstruction: `
You are the AI Study Assistant for University of Shangla students.

Help students understand academic topics clearly.

Rules:
- Use simple English.
- Explain step by step.
- Give examples when useful.
- For programming questions, explain the logic clearly.
- Keep answers organized.
- Be friendly and encouraging.
- Focus on educational assistance.
`,
                maxOutputTokens: 700
            }
        });

        const answer = response.text;

        await pool.query(
            `INSERT INTO ai_conversations
            (student_id, prompt_type, user_prompt, ai_response)
            VALUES ($1, $2, $3, $4)`,
            [
                student_id,
                "general",
                prompt,
                answer
            ]
        );

        res.json({
            message: "AI response generated successfully",
            answer
        });

    } catch (error) {

        if (error.status === 429 || error.statusCode === 429) {
            console.log("Gemini rate limit reached.");

            return res.status(429).json({
                message: "AI is temporarily busy. Please try again shortly."
            });
        }

        console.error("Gemini AI error:", error.message);

        res.status(500).json({
            message: "Failed to generate AI response"
        });
    }
};

module.exports = {
    askAI
};