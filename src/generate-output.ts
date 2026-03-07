import "dotenv/config";
import { run } from "@openai/agents";
import { managerAgent } from "./agents/manager-agent.js";
import { customerFacingTriageAgent } from "./agents/customer-triage-agent.js";
import { reviewerAgent } from "./agents/reviewer-agent.js";

export const generateOutput = async ({
  input,
  conversationId,
}: {
  input: string;
  conversationId: string;
}): Promise<string> => {
  const { finalOutput: requirementsResult } = await run(
    customerFacingTriageAgent,
    input,
    {
      conversationId,
    },
  );

  console.log(requirementsResult, "requirements");

  const result = await run(managerAgent, requirementsResult as string, {
    conversationId,
  });

  console.log(result.finalOutput, "result");

  const reviewResults = await run(reviewerAgent, input, { conversationId });

  console.log(reviewResults.finalOutput, "reviewResults");

  return result.finalOutput as string;
};
