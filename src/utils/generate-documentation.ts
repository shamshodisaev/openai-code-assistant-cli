import OpenAI from "openai";
import { readFileContent } from "./files.js";
import { OPENAI_MODEL_NAME } from "../config.js";

const openai = new OpenAI();

export async function generateDocumentation(filePath: string) {
  const fileContent = readFileContent(filePath);

  if (!fileContent) {
    return "Error: Unable to read file content.";
  }

  const response = await openai.completions.create({
    model: OPENAI_MODEL_NAME,
    prompt: `Generate documentation for the following code:\n\n${fileContent}`,
    max_tokens: 300,
  });

  return response.choices[0]?.text;
}
