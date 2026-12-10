# Installation

Prerequisites: an existing Pi installation and, for build/test integration, a working Engineering Core configuration.

Clone this repository and check out the candidate branch. Try the local package installation command `pi install /absolute/path/to/pi-engineering-workflow` after checking your installed Pi help. Restart Pi and confirm the six skills are discoverable. Package discovery has not yet been tested against a live Pi installation.

Run `npm test` with Node.js 20 or newer. This checks structure only. Merge the optional AGENTS template manually; never overwrite existing instructions.

To remove the package, consult the installed Pi package-management help. No Rust or Docker changes are required.
