import "dotenv/config";
import { run } from "@openai/agents";
import { supervisorAgent } from "./agents/supervisor-agent.js";
import { marked } from "marked";
import { logOutputIteratively } from "./utils/cmd-operations.js";

export const generateOutput = async ({
  input,
  conversationId,
  signal,
}: {
  input: string;
  conversationId: string;
  signal?: AbortController["signal"];
}): Promise<string> => {
  const logIntervalId = logOutputIteratively("thinking");

  const result = await run(supervisorAgent, input, {
    conversationId,
    ...(signal ? { signal } : undefined),
  });

  clearInterval(logIntervalId);

  return result.finalOutput as string;
};
