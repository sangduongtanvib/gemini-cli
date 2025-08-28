#!/usr/bin/env node
/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Simple demo script to test Gemini CLI MCP Server
 */

import { spawn } from 'node:child_process';

async function sendMCPRequest(method: string, params: any = {}): Promise<any> {
  const request = {
    jsonrpc: '2.0',
    id: Date.now(),
    method,
    params
  };

  return new Promise((resolve, reject) => {
    const serverProcess = spawn('node', ['dist/index.js'], {
      stdio: ['pipe', 'pipe', 'pipe']
    });

    let output = '';
    let error = '';

    serverProcess.stdout.on('data', (data) => {
      output += data.toString();
    });

    serverProcess.stderr.on('data', (data) => {
      error += data.toString();
    });

    serverProcess.on('close', (code) => {
      if (code !== 0) {
        reject(new Error(`Server process exited with code ${code}: ${error}`));
        return;
      }

      try {
        const response = JSON.parse(output.trim());
        if (response.error) {
          reject(new Error(`MCP Error: ${response.error.message}`));
        } else {
          resolve(response.result);
        }
      } catch (parseError: any) {
        reject(new Error(`Failed to parse response: ${parseError?.message || parseError}\nOutput: ${output}`));
      }
    });

    // Send request
    serverProcess.stdin.write(JSON.stringify(request) + '\n');
    serverProcess.stdin.end();
  });
}

async function runDemo() {
  console.log('� Gemini CLI MCP Server Demo\n');

  try {
    // Test 1: List tools
    console.log('📋 Testing: List Tools');
    const tools = await sendMCPRequest('tools/list');
    console.log(`✅ Found ${(tools as any).tools.length} tools\n`);

    // Test 2: Read file
    console.log('📄 Testing: Read File');
    const readResult = await sendMCPRequest('tools/call', {
      name: 'read_file',
      arguments: { path: 'package.json' }
    });
    console.log('✅ Successfully read package.json\n');

    // Test 3: Shell command
    console.log('🖥️  Testing: Shell Command');
    const shellResult = await sendMCPRequest('tools/call', {
      name: 'run_shell_command',
      arguments: { command: 'echo "Hello from MCP!"' }
    });
    console.log('✅ Successfully executed shell command\n');

    console.log('🎉 All tests passed! MCP Server is working correctly.');
    console.log('\nNext steps:');
    console.log('1. Install globally: npm install -g .');
    console.log('2. Configure with Claude Desktop (see SETUP.md)');
    console.log('3. Start using Gemini CLI tools via MCP!');

  } catch (error: any) {
    console.error('❌ Demo failed:', error?.message || error);
    process.exit(1);
  }
}

// Run demo if executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  runDemo().catch(console.error);
}