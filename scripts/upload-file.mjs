#!/usr/bin/env node
/**
 * Upload any local file to a GitHub repository (including PNG/JPG/WebP).
 *
 * Usage:
 *   GITHUB_TOKEN=... node scripts/upload-file.mjs ./photo.webp characters/Thom/thom.webp
 *   GITHUB_TOKEN=... node scripts/upload-file.mjs ./photo.png characters/Tim/tim.png --branch main
 *
 * Requires a fine-grained GitHub token with Contents: Read and write
 * for the target repository. Never put the token in this repository.
 */
import { readFile } from "node:fs/promises";
import { basename } from "node:path";

const [localFile, targetPath, ...flags] = process.argv.slice(2);
const branchIndex = flags.indexOf("--branch");
const branch = branchIndex >= 0 ? flags[branchIndex + 1] : "main";
const [owner, repo] = (process.env.GITHUB_REPOSITORY || "timmit147/kerststrip-2026").split("/");
const token = process.env.GITHUB_TOKEN;

if (!localFile || !targetPath || !token || !owner || !repo) {
  console.error("Usage: GITHUB_TOKEN=... node scripts/upload-file.mjs <local-file> <repo/path> [--branch main]");
  process.exit(1);
}
if (targetPath.startsWith("/") || targetPath.split("/").includes("..")) {
  console.error("Target path must be relative and cannot contain '..'.");
  process.exit(1);
}

const api = `https://api.github.com/repos/${owner}/${repo}/contents/${targetPath.split("/").map(encodeURIComponent).join("/")}`;
const headers = {
  Authorization: `Bearer ${token}`,
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  "Content-Type": "application/json"
};

const bytes = await readFile(localFile);
let sha;
const existing = await fetch(`${api}?ref=${encodeURIComponent(branch)}`, { headers });
if (existing.ok) {
  sha = (await existing.json()).sha;
} else if (existing.status !== 404) {
  throw new Error(`Could not check destination: ${existing.status} ${await existing.text()}`);
}

const response = await fetch(api, {
  method: "PUT",
  headers,
  body: JSON.stringify({
    message: `Upload ${basename(targetPath)}`,
    content: bytes.toString("base64"),
    branch,
    ...(sha ? { sha } : {})
  })
});
if (!response.ok) {
  throw new Error(`GitHub upload failed: ${response.status} ${await response.text()}`);
}
const result = await response.json();
console.log(`Uploaded ${localFile} -> ${owner}/${repo}/${targetPath}`);
console.log(result.content?.html_url || result.commit?.html_url || "Commit created.");
