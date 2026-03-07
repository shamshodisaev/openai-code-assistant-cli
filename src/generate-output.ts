import "dotenv/config";
import { run } from "@openai/agents";
import { managerAgent } from "./agents/manager-agent.js";
import { customerFacingTriageAgent } from "./agents/customer-triage-agent.js";
import { reviewerAgent } from "./agents/reviewer-agent.js";
import { marked } from "marked";
import { logOutputIteratively } from "./utils/cmd-operations.js";

export const generateOutput = async ({
  input,
  conversationId,
}: {
  input: string;
  conversationId: string;
}): Promise<string> => {
  let logIntervalId = logOutputIteratively("thinking");

  const { finalOutput: requirementsResult } = await run(
    customerFacingTriageAgent,
    input,
    {
      conversationId,
    },
  );

  console.log(
    marked(`
    ${requirementsResult}, requirements
    
    `),
  );

  clearInterval(logIntervalId);
  logIntervalId = logOutputIteratively("working");

  const result = await run(managerAgent, requirementsResult as string, {
    conversationId,
  });

  console.log(
    marked(`
        ${result.finalOutput}, result
    
    `),
  );

  clearInterval(logIntervalId);
  logOutputIteratively("reviewing");

  const reviewResults = await run(reviewerAgent, input, { conversationId });

  console.log(marked(`${reviewResults.finalOutput}, reviewResults`));

  return result.finalOutput as string;
};
