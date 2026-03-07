import "dotenv/config";
import { run } from "@openai/agents";
import { supervisorAgent } from "./agents/supervisor-agent.js";
import { marked } from "marked";
import { logOutputIteratively } from "./utils/cmd-operations.js";

export const generateOutput = async ({
  input,
  conversationId,
}: {
  input: string;
  conversationId: string;
}): Promise<string> => {
  const logIntervalId = logOutputIteratively("thinking");

  const result = await run(supervisorAgent, input, {
    conversationId,
  });

  clearInterval(logIntervalId);

  console.log(
    marked(`

${result.finalOutput}
`),
  );

  return result.finalOutput as string;
};
