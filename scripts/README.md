# Binary file uploader

Upload images and other binary files (PNG, JPG, WebP, PDF, etc.) to this repository using the GitHub Contents API.

## Requirements

- Node.js 18 or newer
- A GitHub fine-grained personal access token limited to this repository, with **Contents: Read and write**
- Keep the token private. Never commit it or paste it into chat.

## Use

From the repository root:

```bash
GITHUB_TOKEN=YOUR_TOKEN node scripts/upload-file.mjs ./path/to/image.png characters/Thom/thom.png
```

On PowerShell:

```powershell
$env:GITHUB_TOKEN = "YOUR_TOKEN"
node scripts/upload-file.mjs .\path\to\image.png characters/Thom/thom.png
```

Optional branch:

```bash
GITHUB_TOKEN=YOUR_TOKEN node scripts/upload-file.mjs ./photo.webp characters/Thom/thom.webp --branch main
```

The script checks whether the destination already exists. It creates a new file or updates the existing file, then prints the GitHub URL. It does not expose or store your token.
