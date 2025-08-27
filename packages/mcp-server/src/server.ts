/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import { Tool } from '@modelcontextprotocol/sdk/types.js';
import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, resolve, dirname, basename } from 'node:path';
import { cwd } from 'node:process';

/**
 * Main MCP Server class that exposes Gemini CLI tools
 */
export class GeminiCliMcpServer {
  private readonly workingDirectory: string;

  constructor(workingDir?: string) {
    this.workingDirectory = workingDir || cwd();
  }

  /**
   * List all available tools
   */
  async listTools(): Promise<Tool[]> {
    return [
      {
        name: 'read_file',
        description: 'Read the contents of a file',
        inputSchema: {
          type: 'object',
          properties: {
            path: {
              type: 'string',
              description: 'Path to the file to read'
            }
          },
          required: ['path']
        }
      },
      {
        name: 'write_file',
        description: 'Write content to a file',
        inputSchema: {
          type: 'object',
          properties: {
            path: {
              type: 'string',
              description: 'Path to the file to write'
            },
            content: {
              type: 'string',
              description: 'Content to write to the file'
            }
          },
          required: ['path', 'content']
        }
      },
      {
        name: 'list_directory',
        description: 'List contents of a directory',
        inputSchema: {
          type: 'object',
          properties: {
            path: {
              type: 'string',
              description: 'Path to the directory to list'
            }
          },
          required: ['path']
        }
      },
      {
        name: 'run_shell_command',
        description: 'Execute a shell command',
        inputSchema: {
          type: 'object',
          properties: {
            command: {
              type: 'string',
              description: 'Shell command to execute'
            },
            directory: {
              type: 'string',
              description: 'Working directory for the command (optional)'
            }
          },
          required: ['command']
        }
      },
      {
        name: 'search_files',
        description: 'Search for text within files using grep',
        inputSchema: {
          type: 'object',
          properties: {
            pattern: {
              type: 'string',
              description: 'Text pattern to search for'
            },
            path: {
              type: 'string',
              description: 'Path to search in (file or directory)'
            },
            recursive: {
              type: 'boolean',
              description: 'Search recursively in directories (default: true)'
            }
          },
          required: ['pattern', 'path']
        }
      },
      {
        name: 'ask_gemini',
        description: 'Ask a question to Gemini AI about code or files',
        inputSchema: {
          type: 'object',
          properties: {
            question: {
              type: 'string',
              description: 'Question to ask Gemini'
            },
            context_files: {
              type: 'array',
              items: {
                type: 'string'
              },
              description: 'Optional list of file paths to provide as context'
            }
          },
          required: ['question']
        }
      }
    ];
  }

  /**
   * Execute a tool call
   */
  async callTool(name: string, args: Record<string, any>): Promise<string> {
    switch (name) {
      case 'read_file':
        return this.readFile(args.path);
      
      case 'write_file':
        return this.writeFile(args.path, args.content);
      
      case 'list_directory':
        return this.listDirectory(args.path);
      
      case 'run_shell_command':
        return this.runShellCommand(args.command, args.directory);
      
      case 'search_files':
        return this.searchFiles(args.pattern, args.path, args.recursive);
      
      case 'ask_gemini':
        return this.askGemini(args.question, args.context_files);
      
      default:
        throw new Error(`Unknown tool: ${name}`);
    }
  }

  /**
   * Read a file and return its contents
   */
  private readFile(filePath: string): string {
    try {
      const fullPath = resolve(this.workingDirectory, filePath);
      const content = readFileSync(fullPath, 'utf-8');
      return `File: ${filePath}\n\`\`\`\n${content}\n\`\`\``;
    } catch (error) {
      throw new Error(`Failed to read file ${filePath}: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Write content to a file
   */
  private writeFile(filePath: string, content: string): string {
    try {
      const fullPath = resolve(this.workingDirectory, filePath);
      
      // Create directory if it doesn't exist
      const dir = dirname(fullPath);
      execSync(`mkdir -p "${dir}"`, { cwd: this.workingDirectory });
      
      writeFileSync(fullPath, content, 'utf-8');
      return `Successfully wrote to ${filePath}`;
    } catch (error) {
      throw new Error(`Failed to write file ${filePath}: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * List directory contents
   */
  private listDirectory(dirPath: string): string {
    try {
      const fullPath = resolve(this.workingDirectory, dirPath);
      
      if (!existsSync(fullPath)) {
        throw new Error(`Directory does not exist: ${dirPath}`);
      }

      const items = readdirSync(fullPath);
      const itemDetails = items.map(item => {
        const itemPath = join(fullPath, item);
        const stats = statSync(itemPath);
        const type = stats.isDirectory() ? 'directory' : 'file';
        const size = stats.isFile() ? stats.size : '-';
        return `${type.padEnd(10)} ${size.toString().padEnd(10)} ${item}`;
      });

      return `Directory listing for ${dirPath}:\n\n${'Type'.padEnd(10)} ${'Size'.padEnd(10)} Name\n${'-'.repeat(50)}\n${itemDetails.join('\n')}`;
    } catch (error) {
      throw new Error(`Failed to list directory ${dirPath}: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Execute a shell command
   */
  private runShellCommand(command: string, directory?: string): string {
    try {
      const workDir = directory ? resolve(this.workingDirectory, directory) : this.workingDirectory;
      const output = execSync(command, { 
        cwd: workDir, 
        encoding: 'utf-8',
        maxBuffer: 1024 * 1024 // 1MB buffer
      });
      return `Command: ${command}\nWorking directory: ${workDir}\n\nOutput:\n${output}`;
    } catch (error: any) {
      const errorOutput = error.stdout || error.stderr || error.message;
      return `Command: ${command}\nError: ${errorOutput}`;
    }
  }

  /**
   * Search for text within files
   */
  private searchFiles(pattern: string, searchPath: string, recursive: boolean = true): string {
    try {
      const fullPath = resolve(this.workingDirectory, searchPath);
      const recursiveFlag = recursive ? '-r' : '';
      const command = `grep -n ${recursiveFlag} "${pattern}" "${fullPath}" || true`;
      
      const output = execSync(command, { 
        cwd: this.workingDirectory, 
        encoding: 'utf-8',
        maxBuffer: 1024 * 1024
      });
      
      if (!output.trim()) {
        return `No matches found for pattern "${pattern}" in ${searchPath}`;
      }
      
      return `Search results for "${pattern}" in ${searchPath}:\n\n${output}`;
    } catch (error) {
      throw new Error(`Failed to search files: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Ask Gemini AI a question with optional context files
   */
  private askGemini(question: string, contextFiles?: string[]): string {
    try {
      // Prepare the command arguments
      let command = 'npx @google/gemini-cli';
      
      // Add context files if provided
      if (contextFiles && contextFiles.length > 0) {
        const validFiles = contextFiles.filter(file => {
          const fullPath = resolve(this.workingDirectory, file);
          return existsSync(fullPath);
        });
        
        if (validFiles.length > 0) {
          command += ` --include-files "${validFiles.join(',')}"`;
        }
      }
      
      // Add the question as a prompt
      command += ` -p "${question.replace(/"/g, '\\"')}"`;
      
      const output = execSync(command, { 
        cwd: this.workingDirectory, 
        encoding: 'utf-8',
        maxBuffer: 2 * 1024 * 1024, // 2MB buffer for AI responses
        timeout: 60000 // 60 second timeout
      });
      
      return `Gemini AI Response:\n\n${output}`;
    } catch (error: any) {
      // If Gemini CLI is not available, provide a helpful message
      if (error.message.includes('command not found') || error.message.includes('not found')) {
        return `Gemini CLI is not installed or not available in PATH. Please install it first with: npm install -g @google/gemini-cli`;
      }
      
      const errorOutput = error.stdout || error.stderr || error.message;
      return `Failed to get response from Gemini AI: ${errorOutput}`;
    }
  }
}