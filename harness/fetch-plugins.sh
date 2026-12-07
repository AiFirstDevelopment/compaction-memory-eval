#!/bin/sh
# Clones the plugins under test into plugins/, each at the commit that was reviewed before it ran (see README.md).
set -e
cd "$(dirname "$0")/.."
mkdir -p plugins
fetch() {
  if [ ! -d "plugins/$1" ]; then git clone --quiet "https://github.com/$2.git" "plugins/$1"; fi
  git -C "plugins/$1" fetch --quiet origin "$3" 2>/dev/null || true
  git -C "plugins/$1" checkout --quiet "$3"
  echo "$1 at $(git -C "plugins/$1" rev-parse --short HEAD)"
}
fetch episodic-memory obra/episodic-memory a432bcbfa6ee38023d71e8f9bd5d23fa14454f19
fetch memsearch zilliztech/memsearch c4cd6732a57ae0cb5f76b999ed1ac6a017d02301
# memsearch's hooks install or upgrade its Python package from PyPI unless it is already installed; pin it first.
uv tool install --quiet 'memsearch[onnx]==0.4.28' 2>/dev/null || uv tool install 'memsearch[onnx]==0.4.28'
