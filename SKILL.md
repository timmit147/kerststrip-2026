---
name: github-binary-upload
description: Upload images and other binary files to GitHub repositories safely, with a commit and verification. Use whenever the user asks to add, upload, or replace a file in GitHub.
---

# GitHub binary file upload

## Goal

Add the user's requested file to the requested GitHub repository and path. Treat images, PDFs, archives, audio, video, fonts, and other non-text files as binary data. Never corrupt them by uploading them as UTF-8 text.

## Workflow

1. **Identify the target**
   - Confirm the repository, branch, and destination path from the current request and conversation.
   - If the destination is clear from context, do not ask the user to repeat it.
   - Check whether the destination already exists before writing. If it exists, preserve it unless the user requested replacement.

2. **Obtain the exact file bytes**
   - Use the actual user-provided file or generated artifact, not a recreated approximation.
   - Preserve the original file format and quality unless conversion or resizing was requested or is essential; if conversion is necessary, explain it.
   - Never infer a local file path from a filename. Verify the file exists in the active runtime before using it.
   - Do not expose, log, commit, or embed access tokens or other secrets.

3. **Upload as binary**
   - Prefer the Git data API when the available GitHub integration supports it:
     1. Create a Git blob with the file bytes encoded as Base64 (encoding: base64).
     2. Create a tree entry with the destination path, blob SHA, and mode 100644 (or 100755 only when executable).
     3. Create a commit using the new tree and current parent commit.
     4. Update the intended branch reference to the new commit, using an expected current SHA / lease when supported.
   - For text files, a UTF-8 contents API is acceptable. For binary files, never pass raw bytes through a UTF-8 text-file operation.
   - If the integration cannot access the file bytes or cannot safely perform the binary upload, use a local script or ask the user to run the documented upload command. Do not claim that a file was uploaded when only instructions or a script were committed.

4. **Verify**
   - Fetch the destination file from GitHub after the commit.
   - Confirm the path, file presence, branch, and commit.
   - For binary files, compare the fetched Base64 content or decoded bytes against the source bytes when possible (for example, by comparing SHA-256 hashes).
   - If byte-for-byte verification is not possible, state exactly what was verified and what was not.

5. **Report clearly**
   - Give the repository path, direct file link, and commit link when available.
   - Mention any conversion, resizing, or quality change.
   - Be honest about failures, partial completion, or verification limits. Never invent a successful upload, hash, commit, or URL.

## Security and reliability

- Use the least-privilege GitHub token required (repository Contents read/write).
- Keep tokens in environment variables or the approved secret store; never put them in source files, command history, logs, chat messages, or commits.
- Do not overwrite an existing file without clear user intent.
- Avoid force-pushing. Use a normal fast-forward update and an expected-SHA check where available.
- If the branch changes concurrently and the update is rejected, fetch the latest branch head and rebuild the tree/commit; do not force the update blindly.
- Do not upload private or sensitive files to a public repository without explicit user authorization.

## Reusable-skill preference

When the user asks for a repeatable workflow, convention, or instruction that would be useful in future work, create or update an appropriate reusable skill directly in the relevant repository when the destination is clear. Do not ask for confirmation merely to make it a skill. Ask one concise question only when an essential detail (such as the target repository or intended behavior) is missing.