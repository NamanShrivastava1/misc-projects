import getLlmResponse from "./src/llm.js";
import { getVectorStore } from "./src/pinecone.js";

const question =
    "How many days of earned leave can be carried forward to the next year?";

const vectorStore = await getVectorStore();
const results = await vectorStore.similaritySearch(question, 4);
const context = results.map((r) => r.pageContent).join("\n\n---\n\n");

const prompt = `You are an HR assistant for NovaBytes.
Answer ONLY using the context below. If the answer is not in the context, say "I don't know based on the policy document."

Context:
${context}

Question: ${question}
Answer:`;

console.log(await getLlmResponse(prompt));
