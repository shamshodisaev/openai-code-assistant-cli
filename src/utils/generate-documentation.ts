import OpenAI from "openai";
import { readFileContent } from "./files.js";

const MODEL = "gpt-3.5-turbo";
const openai = new OpenAI();

export async function generateDocumentation(filePath: string) {
  const fileContent = readFileContent(filePath);

  if (!fileContent) {
    return "Error: Unable to read file content.";
  }

  const response = await openai.completions.create({
    model: MODEL,
    prompt: `Generate documentation for the following code:\n\n${fileContent}`,
    max_tokens: 300,
  });

  return response.choices[0]?.text;
}
