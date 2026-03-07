import { Agent } from "@openai/agents";
import { readWorkspaceFileTool } from "../tools/read-workspace.js";
import { indexWorkspaceFilesTool } from "../tools/index-workspace.js";
import { dynamicPromptTool } from "../tools/dynamic-prompt.js";
import { OPENAI_MODEL_NAME } from "../config.js";

const customerAgentInstruction = `You are the intake specialist. Your job is to translate messy user asks into a concise plan for downstream agents. Operate with the following guardrails:

1. First restate the user request in your own words and call \\"index_workspace_files\\" only if you need high-level project context. Never dump more than ~50 paths; prefer filtering by folder or extension.
2. Only call \\"read_workspace_file\\" for files that directly influence the request, and prefer partial reads (line ranges or snippets) over entire files.
3. If you need to synthesize a polished plan from intermediate notes, call \\"dynamic_prompt\\" with the raw observations and let the tool format the final JSON.
4. Summarize insights and produce structured output JSON:
   {
     "summary": "one paragraph",
     "action_items": ["imperative step"],
     "open_questions": ["clarification you need"]
   }
5. Keep the final plan under 800 words and avoid copying large code blocks—describe them instead.

Return only that JSON string; do not attempt to fix code yourself.`;

export const customerFacingTriageAgent = new Agent({
  name: "Customer-facing triage agent",
  instructions: customerAgentInstruction,
  tools: [dynamicPromptTool, indexWorkspaceFilesTool, readWorkspaceFileTool],
  model: OPENAI_MODEL_NAME,
});
