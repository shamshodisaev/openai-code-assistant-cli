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

type WriteWorkspaceFileParameters = {
  relativePath: string;
  content: string;
};

export const writeWorkspaceFileTool = tool({
  name: "write_workspace_file",
  description: "Write UTF-8 content project file.",
  parameters: {
    type: "object",
    properties: {
      relativePath: {
        type: "string",
        description: "Path relative to the workspace root, e.g. src/index.ts",
      },
      content: {
        type: "string",
        description: `Content of project file to write/store. It will create file if file doesn't exist
          
          e.g.: 
          import fs from "fs";
          import path from "path";
          
          export function indexFiles(directory: string, fileExtensions: string[] = []) {
            const files: string[] = [];
          
            function traverse(dir: string) {
              const entries = fs.readdirSync(dir, { withFileTypes: true });
          
              for (const entry of entries) {
                const fullPath = path.join(dir, entry.name);
          
                if (entry.isDirectory()) {
                  traverse(fullPath);
                } else if (
                  fileExtensions.length === 0 || // If no extensions are specified, include all files
                  fileExtensions.includes(path.extname(entry.name))
                ) {
                  files.push(fullPath);
                }
              }
            }
          
            traverse(directory);
            return files;
          }
          
          `,
      },
    },
    required: ["relativePath", "content"],
    additionalProperties: false,
  },
  strict: true,
  needsApproval: async () => false,
  async execute(input: unknown) {
    const { relativePath, content } = input as WriteWorkspaceFileParameters;
    const candidate = resolveWorkspacePath(relativePath);
    await fs.writeFile(candidate, content, "utf8");
    return { content: "OK", isSaved: true };
  },
});
