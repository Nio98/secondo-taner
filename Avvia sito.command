#!/bin/zsh -l
cd "$(dirname "$0")" || exit 1
if ! command -v npm >/dev/null; then echo "Node non trovato: installa Node 22 o più recente."; read -k1; exit 1; fi
[ -d node_modules ] || npm install || { read -k1; exit 1; }
npm run dev -- --open
