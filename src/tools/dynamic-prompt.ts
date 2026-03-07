import { tool } from "@openai/agents";
import z from "zod";

export const dynamicPromptTool = tool({
  name: "dynamic_prompt_generation",
  description:
    "Generates efficient prompt for AI other tools for specific tasks",
  parameters: {
    type: "object",
    properties: {
      objective: {
        type: "string",
        description: "Short sentence describing the current goal",
      },
      workspaceSummary: {
        type: "string",
        description: "Relevant context pulled from files or tests",
      },
      constraints: {
        type: "string",
        description: "Hard requirements (APIs, formatting, testing, etc.)",
      },
    },
    required: ["objective", "workspaceSummary", "constraints"],
    additionalProperties: false,
  },
  strict: true,
  needsApproval: async (_ctx) => false,
  async execute({ objective, workspaceSummary, constraints }: any) {
    const constraintList =
      constraints.length > 0
        ? constraints
            .map((c: string, idx: number) => `${idx + 1}. ${c}`)
            .join("\n")
        : "None provided";

    const prompt = [
      "You are an expert coding copilot embedded in an orchestrated toolchain.",
      `Primary objective: ${objective}`,
      workspaceSummary ? `Context:\n${workspaceSummary}` : null,
      `Constraints:\n${constraintList}`,
      "Output expectations:",
      "- Provide concise reasoning before sharing code.",
      "- Prefer TypeScript, include imports, and ensure lint/tests pass.",
      "- Flag uncertainties or missing data explicitly.",
    ]
      .filter(Boolean)
      .join("\n\n");

    return { prompt };
  },
});
