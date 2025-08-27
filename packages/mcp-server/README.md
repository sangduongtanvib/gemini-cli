# Gemini CLI MCP Server

This package converts Gemini CLI functionality into a Model Context Protocol (MCP) server, allowing other applications like Claude Desktop, VS Code, or any MCP client to use Gemini CLI tools.

## 🚀 Features

The MCP server exposes the following tools:

- **`read_file`** - Read contents of files
- **`write_file`** - Write content to files  
- **`list_directory`** - List directory contents
- **`run_shell_command`** - Execute shell commands
- **`search_files`** - Search for text within files using grep
- **`ask_gemini`** - Ask questions to Gemini AI with optional file context

## 📦 Installation

### From source

```bash
cd packages/mcp-server
npm install
npm run build
```

### Global installation

```bash
npm install -g @google/gemini-cli-mcp-server
```

## 🔧 Usage

### With Claude Desktop

Add to your Claude Desktop configuration file (`~/Library/Application Support/Claude/claude_desktop_config.json` on macOS):

```json
{
  "mcpServers": {
    "gemini-cli": {
      "command": "npx",
      "args": ["@google/gemini-cli-mcp-server"]
    }
  }
}
```

### With VS Code (using MCP extension)

Add to your VS Code MCP configuration:

```json
{
  "servers": {
    "gemini-cli": {
      "command": "npx @google/gemini-cli-mcp-server",
      "type": "stdio"
    }
  }
}
```

### Direct usage

```bash
# Run the MCP server directly
npx @google/gemini-cli-mcp-server

# Or if installed globally
gemini-mcp-server
```

## 🛠️ Development

```bash
# Install dependencies
npm install

# Build the project
npm run build

# Run in development mode with auto-reload
npm run dev

# Run tests
npm test

# Type checking
npm run typecheck
```

## 📋 Tool Reference

### read_file
Read the contents of a file.

**Parameters:**
- `path` (string, required): Path to the file to read

### write_file
Write content to a file.

**Parameters:**
- `path` (string, required): Path to the file to write
- `content` (string, required): Content to write to the file

### list_directory
List contents of a directory.

**Parameters:**
- `path` (string, required): Path to the directory to list

### run_shell_command
Execute a shell command.

**Parameters:**
- `command` (string, required): Shell command to execute
- `directory` (string, optional): Working directory for the command

### search_files
Search for text within files using grep.

**Parameters:**
- `pattern` (string, required): Text pattern to search for
- `path` (string, required): Path to search in (file or directory)
- `recursive` (boolean, optional): Search recursively in directories (default: true)

### ask_gemini
Ask a question to Gemini AI about code or files.

**Parameters:**
- `question` (string, required): Question to ask Gemini
- `context_files` (array of strings, optional): List of file paths to provide as context

## ⚠️ Security Considerations

This MCP server can execute shell commands and read/write files on your system. Only use it with trusted MCP clients and in secure environments.

## 📄 License

Apache 2.0 - See LICENSE file for details.