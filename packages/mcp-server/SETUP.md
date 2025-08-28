# Cấu hình sử dụng Gemini CLI MCP Server

## 🚀 Tổng quan

Tài liệu này hướng dẫn cách tích hợp Gemini CLI MCP Server với các ứng dụng hỗ trợ Model Context Protocol.

## 📱 Claude Desktop

### Cài đặt
```bash
# Cài đặt MCP server
npm install -g @google/gemini-cli-mcp-server

# Hoặc build từ source
cd packages/mcp-server
npm run build
npm install -g .
```

### Cấu hình

Thêm vào file cấu hình Claude Desktop:
- **macOS**: `~/Library/Application Support/Claude/claude_desktop_config.json`
- **Windows**: `%APPDATA%/Claude/claude_desktop_config.json`

```json
{
  "mcpServers": {
    "gemini-cli": {
      "command": "gemini-mcp-server"
    }
  }
}
```

### Hoặc sử dụng npx (không cần cài đặt global)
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

## 🖥️ VS Code với MCP Extension

### Cài đặt MCP Extension
1. Mở VS Code
2. Cài đặt extension hỗ trợ MCP (nếu có)
3. Hoặc sử dụng file `.vscode/mcp.json`

### Cấu hình VS Code MCP
Tạo file `.vscode/mcp.json` trong workspace:

```json
{
  "servers": {
    "gemini-cli": {
      "command": "gemini-mcp-server",
      "type": "stdio",
      "description": "Gemini CLI tools via MCP"
    }
  }
}
```

## 🔧 Cursor IDE

### Cấu hình
Thêm vào settings của Cursor:

```json
{
  "mcp.servers": {
    "gemini-cli": {
      "command": "gemini-mcp-server",
      "args": []
    }
  }
}
```

## 🛠️ Sử dụng programmatically

### Node.js với MCP SDK

```javascript
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

// Tạo kết nối
const transport = new StdioClientTransport({
  command: 'gemini-mcp-server'
});

const client = new Client({
  name: 'my-mcp-client',
  version: '1.0.0'
});

// Kết nối và sử dụng
await client.connect(transport);

// Liệt kê tools
const tools = await client.listTools();
console.log('Available tools:', tools);

// Gọi tool
const result = await client.callTool('read_file', {
  path: 'package.json'
});
console.log('Result:', result);

await client.close();
```

## 📋 Danh sách Tools có sẵn

### 1. read_file
Đọc nội dung file
```json
{
  "name": "read_file",
  "arguments": {
    "path": "path/to/file.txt"
  }
}
```

### 2. write_file
Ghi nội dung vào file
```json
{
  "name": "write_file", 
  "arguments": {
    "path": "path/to/file.txt",
    "content": "Nội dung file"
  }
}
```

### 3. list_directory
Liệt kê nội dung thư mục
```json
{
  "name": "list_directory",
  "arguments": {
    "path": "path/to/directory"
  }
}
```

### 4. run_shell_command
Thực thi lệnh shell
```json
{
  "name": "run_shell_command",
  "arguments": {
    "command": "ls -la",
    "directory": "/optional/working/dir"
  }
}
```

### 5. search_files
Tìm kiếm text trong files
```json
{
  "name": "search_files",
  "arguments": {
    "pattern": "function",
    "path": "src/",
    "recursive": true
  }
}
```

### 6. ask_gemini
Hỏi Gemini AI
```json
{
  "name": "ask_gemini",
  "arguments": {
    "question": "Explain this code",
    "context_files": ["src/main.ts", "README.md"]
  }
}
```

## 🔍 Debug và troubleshooting

### Kiểm tra MCP server hoạt động
```bash
echo '{"jsonrpc": "2.0", "id": 1, "method": "tools/list", "params": {}}' | gemini-mcp-server
```

### Log debug
Thiết lập biến môi trường để xem logs:
```bash
export MCP_DEBUG=true
export VERBOSE=true
```

### Kiểm tra kết nối trong Claude Desktop
1. Mở Claude Desktop
2. Kiểm tra menu "Settings" > "MCP Servers"
3. Xem status của "gemini-cli" server

## ⚠️ Lưu ý bảo mật

- MCP server có thể thực thi shell commands và đọc/ghi files
- Chỉ sử dụng với clients tin cậy
- Cân nhắc chạy trong sandbox environment cho production
- Kiểm tra permissions của working directory

## 🔄 Updates

Để cập nhật MCP server:
```bash
npm update -g @google/gemini-cli-mcp-server
```

Hoặc build lại từ source:
```bash
cd packages/mcp-server
git pull
npm run build
npm install -g .
```