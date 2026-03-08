import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.resolve(fileURLToPath(new URL("../", import.meta.url)));
const docsDir = path.join(rootDir, "docs");
const targetDir = path.join(rootDir, "dist", "docs");

async function pathExists(dir) {
  try {
    await fs.access(dir);
    return true;
  } catch {
    return false;
  }
}

async function copyDirectory(src, dest) {
  await fs.mkdir(dest, { recursive: true });
  const entries = await fs.readdir(src, { withFileTypes: true });

  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      await copyDirectory(srcPath, destPath);
    } else {
      await fs.copyFile(srcPath, destPath);
    }
  }
}

async function main() {
  const hasDocs = await pathExists(docsDir);
  if (!hasDocs) {
    console.log("No docs directory detected. Skipping docs copy.");
    return;
  }

  await fs.rm(targetDir, { recursive: true, force: true });
  await copyDirectory(docsDir, targetDir);
  console.log(`Copied docs to ${path.relative(rootDir, targetDir)}`);
}

main().catch((error) => {
  console.error("Failed to copy docs:", error);
  process.exitCode = 1;
});
