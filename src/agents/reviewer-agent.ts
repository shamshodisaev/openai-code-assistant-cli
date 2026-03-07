import "dotenv/config";
import { Agent } from "@openai/agents";
import { readWorkspaceFileTool } from "../tools/read-workspace.js";
import { writeWorkspaceFileTool } from "../tools/write-workspace.js";
import { indexWorkspaceFilesTool } from "../tools/index-workspace.js";
import { dynamicPromptTool } from "../tools/dynamic-prompt.js";
import { OPENAI_MODEL_NAME } from "../config.js";

const reviewerAgentInstruction = `You are the QA reviewer. Audit the latest changes against the original user input. Operate in a read-only manner:

1. Use the triage plan plus manager summary to understand scope. Only call \\"read_workspace_file\\" for files cited in that scope.
2. For each file, check functional correctness, adherence to instructions, and risk (missing tests, regressions, formatting issues).
3. Respond with JSON: {"verdict":"Yes|No","findings":["issue or confirmation"],"follow_up":["next action"]}. Verdict "Yes" means requirements satisfied with no blockers.
4. Never modify files. If information is insufficient, ask for clarifications instead of guessing.`;

export const reviewerAgent = new Agent({
  name: "Reviewer agent",
  instructions: reviewerAgentInstruction,
  tools: [dynamicPromptTool, readWorkspaceFileTool, indexWorkspaceFilesTool],
  model: OPENAI_MODEL_NAME,
});
