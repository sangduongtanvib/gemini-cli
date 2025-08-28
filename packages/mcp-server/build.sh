#!/usr/bin/env bash

# Build and test the MCP server package

set -e

echo "Building Gemini CLI MCP Server..."

# Navigate to MCP server directory
cd "$(dirname "$0")"

# Install dependencies
echo "Installing dependencies..."
npm install

# Run type checking
echo "Running type checks..."
npm run typecheck

# Run tests
echo "Running tests..."
npm test -- --run

# Build the project
echo "Building project..."
npm run build

# Make the binary executable
chmod +x dist/index.js

echo "✅ Build completed successfully!"
echo ""
echo "To test the MCP server:"
echo "  echo '{\"jsonrpc\": \"2.0\", \"id\": 1, \"method\": \"tools/list\", \"params\": {}}' | node dist/index.js"
echo ""
echo "To run the MCP server:"
echo "  npm start"
echo ""
echo "To install globally:"
echo "  npm install -g ."