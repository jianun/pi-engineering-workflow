# Installation — 0.1.0-beta.1.2

## Requirements
Git, Node.js 22.18 or newer for CLI/tests, npm for linking, jq for shell examples. Skills-only use needs a compatible host, not Node. Core is separately installed Rust software; Linux supported, macOS CLI builds but persistent runner Linux-only. Guard is optional and separately managed.

## Obtain and validate
```sh
git clone https://github.com/jianun/pi-engineering-workflow.git
cd pi-engineering-workflow
git checkout feature/complete-documentation
node --version
npm test
node scripts/package-skills.mjs --check
```
The branch is a draft; inspect changes and pin an approved commit before use. Do not assume main contains beta.1.2.

## Installation profiles
Minimal: copy a complete skill directory into the host's documented skill location. Pi: from trusted checkout run pi install with the absolute checkout path. Standard: add independently installed Core. Advanced: link portable CLI with npm link from checkout, or invoke node bin/eng-review.mjs directly. Full Pi: optional separately authorized Guard. Do not register experimental reviewer extension on restricted projects.

For Codex, OpenCode and Claude Code use their documented skill discovery paths and copy the entire directory, including references and upstream resources. Do not assume identical paths or permissions. Verify exactly six intended skills; nested archived SKILL.md discovery is a known unresolved risk. If unexpected skills appear, stop and inspect host discovery before enabling. Installer command npx skills add is a candidate only after release and inspection, not a verified installation path.

## Core and environment
See https://github.com/jianun/engineering-core and [Core integration](CROSS-AGENT-CORE.md). Follow its own version-specific install and setup guide; inspect setup changes before approval. Check eng --version and eng --project "$PROJECT" context. For initialized Docker/Tmux environments follow Core attach instructions; never run setup, trust, stop or migrate automatically. Configure project tasks and preview exact commands before user approval.

## Verify and uninstall
Check host skill list, open a reference, run npm test, eng-review --help, and the offline example in [quick start](QUICK-START.md). No live provider required. For uninstall use host's documented removal command or remove only copied skill directories; npm unlink -g pi-engineering-workflow removes global CLI link. Do not delete Core, Guard, project settings or history. See [upgrade](UPGRADE-GUIDE.md).
