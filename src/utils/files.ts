import fs from "fs";
import fsPromise from "fs/promises";
import path from "path";

export async function traverse({
  dir,
  files,
  workspaceRoot,
}: {
  dir: string;
  files: string[];
  workspaceRoot: string;
}) {
  const entries = await fsPromise.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await traverse({ dir: fullPath, files, workspaceRoot });
    } else {
      files.push(path.relative(workspaceRoot, fullPath));
    }
  }
}

export async function indexFiles(
  directory: string,
  fileExtensions: string[] = [],
) {
  const files: string[] = [];

  async function traverse(dir: string) {
    const entries = await fsPromise.readdir(dir, { withFileTypes: true });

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

  await traverse(directory);
  return files;
}

export function buildSearchableIndex(
  directory: string,
  fileExtensions: string[] = [],
) {
  const index: Record<string, string> = {};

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
        const content = readFileContent(fullPath);
        if (content) {
          index[fullPath] = content;
        }
      }
    }
  }

  traverse(directory);
  return index;
}

export function readFileContent(filePath: string) {
  try {
    const content = fs.readFileSync(filePath, "utf-8");
    return content;
  } catch (error: any) {
    console.error(`Error reading file ${filePath}:`, error.message);
    return null;
  }
}

export function getFileContentWithCache(
  fileCache: Record<string, string>,
  filePath: string,
) {
  if (fileCache[filePath]) {
    return fileCache[filePath];
  }

  const content = readFileContent(filePath);
  if (content) {
    fileCache[filePath] = content;
  }
  return content;
}
