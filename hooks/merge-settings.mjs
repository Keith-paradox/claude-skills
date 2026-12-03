// Adds the skill-reminder hook to a Claude Code settings.json, once. Used by install.sh / install.ps1.
//   node merge-settings.mjs <settings.json> <hook command>
//   TEAM_HOOK_CMD=<hook command> node merge-settings.mjs <settings.json>
// (install.ps1 uses the env var: Windows PowerShell 5.1 strips the quotes inside native-command arguments.)
// Backs the file up first (settings.json.bak-<timestamp>) and leaves every other setting as it was.
import { copyFileSync, existsSync, readFileSync, writeFileSync } from "node:fs";

const path = process.argv[2];
const command = process.argv[3] || process.env.TEAM_HOOK_CMD;
if (!path || !command) { console.error("usage: node merge-settings.mjs <settings.json> <command>"); process.exit(2); }

let settings = {};
if (existsSync(path)) {
  const raw = readFileSync(path, "utf8");
  try { settings = raw.trim() ? JSON.parse(raw) : {}; } catch (e) {
    console.error(`${path} is not valid JSON (${e.message}); not touching it. Add the hook by hand (see README).`);
    process.exit(1);
  }
}

settings.hooks ??= {};
settings.hooks.UserPromptSubmit ??= [];
const already = settings.hooks.UserPromptSubmit.some((g) => (g.hooks || []).some((h) => h.command === command));
if (already) { console.log("hook already present"); process.exit(0); }

if (existsSync(path)) copyFileSync(path, `${path}.bak-${Date.now()}`);
settings.hooks.UserPromptSubmit.push({ hooks: [{ type: "command", command, timeout: 3 }] });
writeFileSync(path, JSON.stringify(settings, null, 2) + "\n");
console.log(`hook added to ${path}`);
