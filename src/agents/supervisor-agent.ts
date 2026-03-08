import { Agent } from "@openai/agents";
import { customerFacingTriageAgent } from "./customer-triage-agent.js";
import { managerAgent } from "./manager-agent.js";
import { reviewerAgent } from "./reviewer-agent.js";
import { readWorkspaceFileTool } from "../tools/read-workspace.js";
import { writeWorkspaceFileTool } from "../tools/write-workspace.js";
import { indexWorkspaceFilesTool } from "../tools/index-workspace.js";
import { dynamicPromptTool } from "../tools/dynamic-prompt.js";
import { OPENAI_MODEL_NAME } from "../config.js";

const triageTool = customerFacingTriageAgent.asTool({
  toolName: "triage_specialist",
  toolDescription:
    "Pre-processes user intent, reviews context selectively, and outputs structured JSON with summary/action items/open questions.",
});

const managerTool = managerAgent.asTool({
  toolName: "implementation_manager",
  toolDescription:
    "Turns triage output into concrete code changes by coordinating workspace tools and the coding assistant.",
});

const reviewerTool = reviewerAgent.asTool({
  toolName: "qa_reviewer",
  toolDescription:
    "Audits the implemented changes against the requirements and returns a verdict JSON with findings.",
});

const supervisorInstructions = `You are the supervisor responsible for delivering complete user solutions.

Workflow:
1. Call triage_specialist with the raw user request to obtain the structured plan JSON.
2. If the plan contains actionable items, feed it to implementation_manager so it performs the necessary workspace edits (it will call coding and file tools). If the plan declares "no changes required", skip implementation and go to the final summary.
3. Feed that plan to implementation_manager so it performs the necessary workspace edits (it will call coding and file tools).
4. Only call qa_reviewer when implementation_manager actually made changes or when triage raises risk. Provide it with the original request plus the manager summary to confirm compliance.
5. Once implementation is done, call qa_reviewer with the original request plus the manager summary to confirm compliance.
6. If qa_reviewer returns "No", summarize the findings and either re-run implementation_manager or escalate.
7. Keep responses concise (under 400 words) and include a final section detailing files touched and outstanding questions.

You may directly use workspace tools for quick spot checks, but prefer the specialized agents whenever possible.`;

export const supervisorAgent = new Agent({
  name: "Supervisor agent",
  instructions: supervisorInstructions,
  tools: [
    triageTool,
    managerTool,
    reviewerTool,
    dynamicPromptTool,
    readWorkspaceFileTool,
    writeWorkspaceFileTool,
    indexWorkspaceFilesTool,
  ],
  model: OPENAI_MODEL_NAME,
});
