import "dotenv/config";
import { Agent, run } from "@openai/agents";
import OpenAI from "openai";
import { readWorkspaceFileTool } from "./tools/read-workspace.js";
import { writeWorkspaceFileTool } from "./tools/write-workspace.js";
import { indexWorkspaceFilesTool } from "./tools/index-workspace.js";
import { marked } from "marked";
import { markedTerminal } from "marked-terminal";
import { dynamicPromptTool } from "./tools/dynamic-prompt.js";
import { generateOutput } from "./generate-output.js";
import { logThinkProcess, selectOption } from "./utils/cmd-operations.js";

marked.use(markedTerminal({}) as any);

const client = new OpenAI();
const { id: conversationId } = await client.conversations.create({});

const input = process.argv
  .find((arg) => arg.startsWith("--prompt"))
  ?.replace("--prompt=", "");

if (input) {
  generateOutput({
    input,
    conversationId,
  }).then((result) => {
    console.log(marked(result));
  });
}

// conversation history

process.stdin.on("data", (chunk) => {
  console.log(marked("received: " + chunk.toString()));

  let index = 1;

  const intervalTimeout = logThinkProcess();
});
