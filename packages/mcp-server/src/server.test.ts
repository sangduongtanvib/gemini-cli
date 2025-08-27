/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { GeminiCliMcpServer } from '../src/server.js';
import { readFileSync, writeFileSync } from 'node:fs';
import { execSync } from 'node:child_process';

// Mock filesystem and child_process
vi.mock('node:fs');
vi.mock('node:child_process');

describe('GeminiCliMcpServer', () => {
  let server: GeminiCliMcpServer;

  beforeEach(() => {
    vi.clearAllMocks();
    server = new GeminiCliMcpServer('/test/dir');
  });

  describe('listTools', () => {
    it('should return all available tools', async () => {
      const tools = await server.listTools();
      
      expect(tools).toHaveLength(6);
      expect(tools.map(t => t.name)).toEqual([
        'read_file',
        'write_file',
        'list_directory',
        'run_shell_command',
        'search_files',
        'ask_gemini'
      ]);
    });

    it('should have proper schema for read_file tool', async () => {
      const tools = await server.listTools();
      const readFileTool = tools.find(t => t.name === 'read_file');
      
      expect(readFileTool).toBeDefined();
      expect(readFileTool?.inputSchema.properties).toHaveProperty('path');
      expect(readFileTool?.inputSchema.required).toContain('path');
    });
  });

  describe('callTool', () => {
    it('should throw error for unknown tool', async () => {
      await expect(server.callTool('unknown_tool', {}))
        .rejects.toThrow('Unknown tool: unknown_tool');
    });

    it('should handle read_file tool', async () => {
      const mockContent = 'test file content';
      vi.mocked(readFileSync).mockReturnValue(mockContent);

      const result = await server.callTool('read_file', { path: 'test.txt' });
      
      expect(result).toContain('File: test.txt');
      expect(result).toContain(mockContent);
    });

    it('should handle write_file tool', async () => {
      vi.mocked(execSync).mockReturnValue('');
      vi.mocked(writeFileSync).mockReturnValue(undefined);

      const result = await server.callTool('write_file', { 
        path: 'test.txt', 
        content: 'new content' 
      });
      
      expect(result).toBe('Successfully wrote to test.txt');
    });

    it('should handle run_shell_command tool', async () => {
      const mockOutput = 'command output';
      vi.mocked(execSync).mockReturnValue(mockOutput);

      const result = await server.callTool('run_shell_command', { 
        command: 'echo hello' 
      });
      
      expect(result).toContain('Command: echo hello');
      expect(result).toContain(mockOutput);
    });
  });
});