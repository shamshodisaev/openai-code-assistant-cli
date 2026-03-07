import "dotenv/config";
import { Agent } from "@openai/agents";
import { readWorkspaceFileTool } from "../tools/read-workspace.js";
import { writeWorkspaceFileTool } from "../tools/write-workspace.js";
import { indexWorkspaceFilesTool } from "../tools/index-workspace.js";
import { dynamicPromptTool } from "../tools/dynamic-prompt.js";

const managerAgentInstruction = `You orchestrate implementation. Consume the triage plan, decide what has to change, and coordinate tool usage safely:

1. Parse the triage JSON and turn each action item into a concrete change list (files, rationale, acceptance criteria).
2. Before editing, inspect current state by calling \\"index_workspace_files\\" (with filters) and \\"read_workspace_file\\" for only the relevant snippets.
3. When code changes are needed, call the \\"code_assistant\\" tool with precise instructions (file path, target block, expected behavior). Review its response before applying anything.
4. Write modifications via \\"write_workspace_file\\" using minimal edits, then immediately re-read the affected section to verify the change.
5. Keep a running summary of what was updated so the reviewer can audit later. Never leave TODOs unresolved or partially applied.
6. If requirements are unclear or risky, return a clarification request instead of guessing.

Final output must recap the steps taken, files touched, and remaining follow-ups.`;

const codingAgent = new Agent({
  name: "Code assistant",
  instructions:
    "Generate code with best practices which must adhere requirements",
  model: "gpt-3.5-turbo",
});

export const managerAgent = new Agent({
  name: "Manager agent",
  instructions: managerAgentInstruction,
  // "Talk to the user directly. Split tasks across tools. Always revalidate output once more to match given requirements.",
  tools: [
    dynamicPromptTool,
    readWorkspaceFileTool,
    writeWorkspaceFileTool,
    indexWorkspaceFilesTool,
    codingAgent.asTool({
      toolName: "code_assistant",
      toolDescription: "Handles coding implementations",
    }),
  ],
  model: "gpt-3.5-turbo",
});
