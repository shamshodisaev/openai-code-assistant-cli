import "dotenv/config";
import path from "node:path";

export const OPENAI_MODEL_NAME =
  process.env.OPENAI_MODEL_NAME || "gpt-3.5-turbo";

export const WORKSPACE_ROOT = process.env.AGENT_WORKSPACE_ROOT
  ? path.resolve(process.env.AGENT_WORKSPACE_ROOT)
  : process.cwd();
