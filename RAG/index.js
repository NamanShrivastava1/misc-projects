import llm from "./src/llm.js";

const prompt = "What is GenAi";

const response = await llm(prompt);

console.log("Response from LLM:", response);
