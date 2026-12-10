# Installation

Install Pi separately. Engineering Core and Guard are optional independent installations. Check your installed Pi package help, then use `pi install /absolute/path/to/pi-engineering-workflow`. Restart Pi and confirm the six skills are discoverable. Run `npm test` with Node.js 22.18 or newer; this is a static package check, not live acceptance.

Upgrade from alpha.4/5: remove any manually installed workflow.ts symlink or explicit extension registration after inspecting it; do not remove Core or Guard. Restart Pi. Old workflow checkpoints are inert; do not delete session history. No migration of evidence is required. Merge optional AGENTS templates manually.
