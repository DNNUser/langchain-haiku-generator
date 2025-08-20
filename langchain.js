import { config } from "dotenv";
import { ChatOpenAI } from "@langchain/openai";
import { ChatPromptTemplate } from "@langchain/core/prompts";

// Load environment variables from .env file
config();

// 1. Initialize model
const llm = new ChatOpenAI({
  modelName: "gpt-4o-mini",   // or gpt-4.1, gpt-3.5-turbo, etc.
  temperature: 0,
  apiKey: process.env.OPENAI_API_KEY,
});

// 2. Create a prompt
const prompt = ChatPromptTemplate.fromTemplate("Write aggrasive  haiku about {topic}.");

// 3. Create a chain using the pipe operator (modern approach)
const chain = prompt.pipe(llm);

// 4. Run it
const result = await chain.invoke({ topic: "travel by cruise ship" });
console.log(result.content);
