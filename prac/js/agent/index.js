const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config();

const genAI = new GoogleGenerativeAI(process.env.API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-pro" });

// Mock weather function
const getWeatherDetails = async (city) => {
    const mockWeather = {
        'pithoragarh': '5°C',
        'delhi': '10°C'
    };
    return mockWeather[city.toLowerCase()] || '0°C';
};

const generationConfig = {
    temperature: 0.9,
    topP: 0.95,
    topK: 40,
    maxOutputTokens: 8192,
};

async function run() {
    try {
        const systemPrompt = {
            role: "user",
            parts: [{text: `You are an AI Assistant that follows this conversation format:
                START: Begin user interaction
                PLAN: Detail your approach
                ACTION: Call available tools
                OBSERVATION: Process tool results
                OUTPUT: Provide final response
                
                Available tool: getWeatherDetails(city: string): string
                
                Example:
                START {"type":"user", "user":"What is the weather in Delhi?"}
                PLAN {"type":"plan", "plan":"I will check Delhi's weather"}
                ACTION {"type":"action", "function":"getWeatherDetails", "input":"delhi"}
                OBSERVATION {"type":"observation", "observation":"10°C"}
                OUTPUT {"type":"output", "output":"The weather in Delhi is 10°C"}`}]
        };

        const chatSession = model.startChat({
            generationConfig,
            history: [systemPrompt]
        });

        const readline = require('readline').createInterface({
            input: process.stdin,
            output: process.stdout
        });

        const askQuestion = () => {
            readline.question('You: ', async (input) => {
                if (input.toLowerCase() === 'exit') {
                    readline.close();
                    return;
                }

                const response = await chatSession.sendMessage(input);
                console.log('AI:', await response.response.text());
                askQuestion();
            });
        };

        console.log("Chat started (type 'exit' to quit)");
        askQuestion();

    } catch (error) {
        console.error("Error:", error);
    }
}

run();