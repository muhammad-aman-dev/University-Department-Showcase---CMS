
const fs = require("fs");
const path = require("path");

const ROOT_DIR = __dirname;
const OUTPUT_FILE = "project-export.md";

// Directories to ignore
const IGNORE_DIRS = new Set([
  "node_modules",
  ".git",
  ".next",
  ".nuxt",
  "dist",
  "build",
  "coverage",
  ".cache",
  ".turbo",
  ".vercel",
  ".idea",
  ".vscode",
  "vendor",
  "__pycache__"
]);

// Files to ignore
const IGNORE_FILES = new Set([
  ".env",
  ".env.local",
  ".env.development",
  ".env.production",
  ".env.test",
  "package-lock.json",
  "yarn.lock",
  "pnpm-lock.yaml",
  "bun.lockb",
  OUTPUT_FILE
]);

// File extensions to ignore
const IGNORE_EXTENSIONS = new Set([
  ".png", ".jpg", ".jpeg", ".gif", ".webp",
  ".ico", ".svg", ".mp4", ".mp3", ".pdf",
  ".zip", ".rar", ".7z",
  ".exe", ".dll", ".so",
  ".woff", ".woff2", ".ttf", ".otf",
  ".map"
]);

// Maximum file size: 1 MB
const MAX_FILE_SIZE = 1024 * 1024;

let output = "";

function shouldIgnore(name, fullPath, stats) {
  if (IGNORE_DIRS.has(name)) return true;
  if (IGNORE_FILES.has(name)) return true;

  // Ignore every .env variant
  if (name === ".env" || name.startsWith(".env.")) {
    return true;
  }

  if (stats.isFile()) {
    if (IGNORE_EXTENSIONS.has(path.extname(name).toLowerCase())) {
      return true;
    }

    if (stats.size > MAX_FILE_SIZE) {
      console.log(`Skipped large file: ${fullPath}`);
      return true;
    }
  }

  return false;
}

// Generate project folder structure
function generateTree(dir, prefix = "") {
  let result = "";

  let entries = fs.readdirSync(dir, { withFileTypes: true })
    .sort((a, b) => {
      if (a.isDirectory() !== b.isDirectory()) {
        return a.isDirectory() ? -1 : 1;
      }
      return a.name.localeCompare(b.name);
    });

  entries = entries.filter(entry => {
    const fullPath = path.join(dir, entry.name);

    try {
      const stats = fs.lstatSync(fullPath);
      return !entry.isSymbolicLink() &&
        !shouldIgnore(entry.name, fullPath, stats);
    } catch {
      return false;
    }
  });

  entries.forEach((entry, index) => {
    const isLast = index === entries.length - 1;
    const connector = isLast ? "└── " : "├── ";

    result += prefix + connector + entry.name + "\n";

    if (entry.isDirectory()) {
      result += generateTree(
        path.join(dir, entry.name),
        prefix + (isLast ? "    " : "│   ")
      );
    }
  });

  return result;
}

// Read all project files
function collectFiles(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    try {
      const stats = fs.lstatSync(fullPath);

      if (entry.isSymbolicLink()) continue;
      if (shouldIgnore(entry.name, fullPath, stats)) continue;

      if (entry.isDirectory()) {
        collectFiles(fullPath);
      } else if (entry.isFile()) {
        const relativePath = path.relative(ROOT_DIR, fullPath);

        try {
          const content = fs.readFileSync(fullPath, "utf8");

          output += `\n\n---\n\n`;
          output += `## File: ${relativePath}\n\n`;
          output += "````text\n";
          output += content;
          output += "\n````\n";

          console.log(`Added: ${relativePath}`);
        } catch {
          console.log(`Skipped unreadable file: ${relativePath}`);
        }
      }
    } catch {
      console.log(`Skipped: ${fullPath}`);
    }
  }
}

// Start export
console.log("\nExporting project...\n");

output = `# PROJECT EXPORT

Generated: ${new Date().toISOString()}

## PROJECT STRUCTURE

\`\`\`text
${path.basename(ROOT_DIR)}/
${generateTree(ROOT_DIR)}
\`\`\`

## PROJECT FILE CONTENTS
`;

collectFiles(ROOT_DIR);

fs.writeFileSync(
  path.join(ROOT_DIR, OUTPUT_FILE),
  output,
  "utf8"
);

console.log("\n================================");
console.log("PROJECT EXPORT COMPLETED!");
console.log(`Output: ${OUTPUT_FILE}`);
console.log("================================\n");
