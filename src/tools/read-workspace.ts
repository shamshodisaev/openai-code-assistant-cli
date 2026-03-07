// import path from "node:path";
// import fs from "node:fs/promises";

// const workspaceRoot = new URL("../", import.meta.url).pathname;

// export const readWorkspaceFileTool = {
//   type: "function",
//   name: "read_workspace_file",
//   description: "Return UTF-8 contents of a project file for inspection.",
//   parameters: {
//     type: "object",
//     properties: {
//       relativePath: {
//         type: "string",
//         description: "Path relative to the workspace root, e.g. src/index.ts",
//       },
//     },
//     required: ["relativePath"],
//   },
//   execute: async ({ relativePath }: { relativePath: string }) => {
//     const candidate = path.join(workspaceRoot, relativePath);
//     if (!candidate.startsWith(workspaceRoot)) {
//       throw new Error("Path outside workspace.");
//     }
//     const text = await fs.readFile(candidate, "utf8");
//     return { content: text };
//   },
// };

import path from "node:path";
import fs from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { tool } from "@openai/agents";

const workspaceRoot = fileURLToPath(new URL("../../", import.meta.url));

const resolveWorkspacePath = (relativePath: string) => {
  const candidate = path.resolve(workspaceRoot, relativePath);
  if (!candidate.startsWith(workspaceRoot)) {
    throw new Error("Path outside workspace.");
  }
  return candidate;
};

type ReadWorkspaceFileInput = {
  relativePath: string;
};

export const readWorkspaceFileTool = tool({
  name: "read_workspace_file",
  description: "Return UTF-8 contents of a project file for inspection.",
  parameters: {
    type: "object",
    properties: {
      relativePath: {
        type: "string",
        description: "Path relative to the workspace root, e.g. src/index.ts",
      },
    },
    required: ["relativePath"],
    additionalProperties: false,
  },
  strict: true,
  needsApproval: async () => false,
  async execute(input: unknown) {
    const { relativePath } = input as ReadWorkspaceFileInput;
    const filePath = resolveWorkspacePath(relativePath);
    const text = await fs.readFile(filePath, "utf8");
    return { content: text };
  },
});
