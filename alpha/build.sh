#!/bin/sh
# Rebuilds app.js from source/. Needs three 0.187 and esbuild 0.28 in ~/node_modules.
cd "$(dirname "$0")" && NODE_PATH="$HOME/node_modules" ~/node_modules/.bin/esbuild source/app.js --bundle --minify --format=esm --target=es2021 --outfile=app.js
