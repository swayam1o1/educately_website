#!/usr/bin/env bash
set -euo pipefail

# Install OS-level dependencies Playwright needs (uses Playwright helper)
echo "Installing Playwright system dependencies and browsers..."
npx playwright install-deps
npx playwright install

echo "Playwright setup complete. You can now run: npx playwright test"
