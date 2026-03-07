import path from "node:path";
import fs from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { tool } from "@openai/agents";
import z from "zod";

const workspaceRoot = fileURLToPath(new URL("../../", import.meta.url));

export const indexWorkspaceFilesTool = tool({
  name: "index_workspace_files",
  description:
    "Index all existing files under the workspace root and return relative paths.",
  parameters: z.object({}),
  //   {
  //     type: "object",
  //     properties: {},
  //     additionalProperties: false,
  //     required: [],
  //   },
  strict: true,
  needsApproval: async (_ctx) => false,
  async execute() {
    const files: string[] = [];
    await traverse(workspaceRoot, files);
    console.log(files, "files");
    return JSON.stringify({ files });
  },
});

const defaultExclusions = ["node_modules"];

async function traverse(
  dir: string,
  files: string[],
  exclusions: string[] = [],
) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const allExclusions = [...exclusions, ...defaultExclusions];

  for (const entry of entries) {
    if (allExclusions.some((exclusion) => exclusion.includes(entry.name))) {
      continue;
    }

    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      await traverse(fullPath, files, exclusions);
    } else {
      files.push(path.relative(workspaceRoot, fullPath));
    }
  }
}
