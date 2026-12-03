#!/bin/sh
# Fleet Code: add this computer to {{.Server}}
# Usage: curl -fsSL {{.Server}}/api/v1/node/install | sh
# Installs fleetcode-node into ~/.fleetcode/bin (no sudo) and runs
# `fleetcode-node setup`, which checks Docker, connects your agents and
# pairs the computer with your Fleet Code.
set -eu

SERVER='{{.Server}}'
DOWNLOAD='{{.Download}}'

case "$(uname -s)/$(uname -m)" in
  Darwin/arm64) target=darwin-arm64 ;;
  Darwin/x86_64) target=darwin-amd64 ;;
  Linux/x86_64 | Linux/amd64) target=linux-amd64 ;;
  Linux/aarch64 | Linux/arm64) target=linux-arm64 ;;
  *)
    echo "Fleet Code: $(uname -s)/$(uname -m) is not supported yet." >&2
    exit 1
    ;;
esac

dir="$HOME/.fleetcode/bin"
mkdir -p "$dir"
echo "Downloading fleetcode-node ($target)…"
curl -fsSL "$DOWNLOAD/fleetcode-node-$target" -o "$dir/fleetcode-node.download"
chmod +x "$dir/fleetcode-node.download"
mv -f "$dir/fleetcode-node.download" "$dir/fleetcode-node"

# The setup asks questions: read them from the terminal, not from this pipe.
if [ -r /dev/tty ]; then
  exec "$dir/fleetcode-node" setup --server "$SERVER" </dev/tty
fi
exec "$dir/fleetcode-node" setup --server "$SERVER"
