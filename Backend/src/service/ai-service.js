const {GoogleGenAI} = require("@google/genai")

const ai = new GoogleGenAI({});


async function aiResponse(messageHistory) {
    const res = await ai.models.generateContent({
        model:"gemini-2.0-flash",
        contents: messageHistory.map(msg => msg.content).join("\n"),
    })
    return res.text;
}

module.exports = {
    aiResponse
}