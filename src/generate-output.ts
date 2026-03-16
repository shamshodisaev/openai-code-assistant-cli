import "dotenv/config";
import { run } from "@openai/agents";
import { supervisorAgent } from "./agents/supervisor-agent.js";
import { logOutputIteratively } from "./utils/cmd-operations.js";

export const generateOutput = async ({
  input,
  conversationId,
  signal,
}: {
  input: string;
  conversationId: string;
  signal?: AbortController["signal"];
}): Promise<string | undefined> => {
  const logIntervalId = logOutputIteratively("thinking");
  let result;
  try {
    result = await run(supervisorAgent, input, {
      conversationId,
      ...(signal ? { signal } : undefined),
    });
    // console.log(result.runContext.usage);
  } catch (error: any) {
    console.error(error?.message);
  } finally {
    clearInterval(logIntervalId);
  }

  return result?.finalOutput;
};
