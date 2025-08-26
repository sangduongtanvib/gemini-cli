/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import type {
  GenerateContentResponse,
  GenerateContentParameters,
  CountTokensResponse,
  CountTokensParameters,
  EmbedContentResponse,
  EmbedContentParameters,
  Part,
} from '@google/genai';
import type { ContentGenerator } from '../core/contentGenerator.js';
import { createHash, createHmac } from 'node:crypto';

/**
 * AWS Bedrock provider implementation for Claude models
 */
export class AWSBedrockProvider implements ContentGenerator {
  private accessKeyId: string;
  private secretAccessKey: string;
  private region: string;
  private model: string;

  constructor(config: {
    model: string;
    awsAccessKeyId: string;
    awsSecretAccessKey: string;
    awsRegion: string;
  }) {
    this.model = config.model;
    this.accessKeyId = config.awsAccessKeyId;
    this.secretAccessKey = config.awsSecretAccessKey;
    this.region = config.awsRegion;
  }

  async generateContent(
    request: GenerateContentParameters,
    userPromptId: string,
  ): Promise<GenerateContentResponse> {
    const claudeRequest = this.convertToClaudeFormat(request);
    
    // Check if this is a JSON request
    const isJsonRequest = request.config?.responseMimeType === 'application/json';
    
    if (isJsonRequest) {
      // Add JSON format instruction to the system message
      const jsonInstruction = '\n\nIMPORTANT: You must respond with valid JSON only. Do not include any markdown formatting, explanations, or text outside the JSON object.';
      
      // Add JSON instruction to the last user message
      if (claudeRequest.messages && claudeRequest.messages.length > 0) {
        const lastMessage = claudeRequest.messages[claudeRequest.messages.length - 1];
        if (lastMessage.role === 'user') {
          lastMessage.content += jsonInstruction;
        }
      }
    }
    
    const response = await this.makeBedrockRequest('bedrock-runtime', 'InvokeModel', {
      modelId: this.model,
      contentType: 'application/json',
      accept: 'application/json',
      body: JSON.stringify(claudeRequest),
    });

    const data = JSON.parse(response);
    return this.convertFromClaudeFormat(data);
  }

  async generateContentStream(
    request: GenerateContentParameters,
    userPromptId: string,
  ): Promise<AsyncGenerator<GenerateContentResponse>> {
    // For now, implement non-streaming version
    // AWS Bedrock streaming requires more complex implementation
    const result = await this.generateContent(request, userPromptId);
    
    async function* generator() {
      yield result;
    }
    
    return generator();
  }

  async countTokens(request: CountTokensParameters): Promise<CountTokensResponse> {
    // Claude doesn't have a direct token counting API
    // Rough estimation: 1 token ≈ 4 characters for Claude
    const text = this.extractTextFromRequest(request);
    const estimatedTokens = Math.ceil(text.length / 4);
    
    return {
      totalTokens: estimatedTokens,
    };
  }

  async embedContent(request: EmbedContentParameters): Promise<EmbedContentResponse> {
    // AWS Bedrock doesn't provide embedding through Claude models
    // You would need to use Amazon Titan embeddings models
    throw new Error('Embedding not supported for Claude models. Use Amazon Titan embedding models.');
  }

  async generateJson(
    request: GenerateContentParameters,
    userPromptId: string,
  ): Promise<GenerateContentResponse> {
    // For JSON generation, modify the request to ask for JSON format
    const claudeRequest = this.convertToClaudeFormat(request);
    
    // Add JSON format instruction to the system message
    const jsonInstruction = '\n\nPlease respond with valid JSON only. Do not include any markdown formatting or explanations outside the JSON.';
    
    // Add JSON instruction to the last user message
    if (claudeRequest.messages && claudeRequest.messages.length > 0) {
      const lastMessage = claudeRequest.messages[claudeRequest.messages.length - 1];
      if (lastMessage.role === 'user') {
        lastMessage.content += jsonInstruction;
      }
    }

    const response = await this.makeBedrockRequest('bedrock-runtime', 'InvokeModel', {
      modelId: this.model,
      contentType: 'application/json',
      accept: 'application/json',
      body: JSON.stringify(claudeRequest),
    });

    const data = JSON.parse(response);
    return this.convertFromClaudeFormat(data);
  }

  private convertToClaudeFormat(request: GenerateContentParameters) {
    const messages = [];
    
    if (request.contents) {
      const contents = Array.isArray(request.contents) ? request.contents : [request.contents];
      
      for (const content of contents) {
        if (typeof content === 'string') {
          messages.push({
            role: 'user',
            content: content,
          });
        } else if ('parts' in content) {
          // This is a Content object
          const text = this.extractTextFromParts(content.parts || []);
          messages.push({
            role: content.role === 'user' ? 'user' : 'assistant',
            content: text,
          });
        }
      }
    }

    return {
      anthropic_version: 'bedrock-2023-05-31',
      max_tokens: request.config?.maxOutputTokens || 4096,
      temperature: request.config?.temperature || 0.7,
      messages,
    };
  }

  private convertFromClaudeFormat(data: any): GenerateContentResponse {
    const content = data.content?.[0]?.text || '';
    
    return {
      candidates: [{
        content: {
          role: 'model',
          parts: [{ text: content }],
        },
        finishReason: this.mapStopReason(data.stop_reason),
        index: 0,
      }],
      usageMetadata: data.usage ? {
        promptTokenCount: data.usage.input_tokens,
        candidatesTokenCount: data.usage.output_tokens,
        totalTokenCount: data.usage.input_tokens + data.usage.output_tokens,
      } : undefined,
    } as GenerateContentResponse;
  }

  private extractTextFromParts(parts: Part[]): string {
    return parts.map((part: Part) => {
      if (typeof part === 'string') return part;
      if (part && typeof part === 'object' && 'text' in part) return part.text || '';
      return '';
    }).join('');
  }

  private extractTextFromRequest(request: CountTokensParameters): string {
    if (!request.contents) return '';
    
    const contents = Array.isArray(request.contents) ? request.contents : [request.contents];
    return contents.map((content) => {
      if (typeof content === 'string') return content;
      if ('parts' in content) {
        return this.extractTextFromParts(content.parts || []);
      }
      if ('text' in content) {
        return content.text || '';
      }
      return '';
    }).join(' ');
  }

  private mapStopReason(reason: string) {
    switch (reason) {
      case 'end_turn': return 'STOP' as const;
      case 'max_tokens': return 'MAX_TOKENS' as const;
      case 'stop_sequence': return 'STOP' as const;
      default: return 'OTHER' as const;
    }
  }

  private async makeBedrockRequest(service: string, operation: string, params: any): Promise<string> {
    const endpoint = `https://${service}.${this.region}.amazonaws.com`;
    // Don't encode here, let signRequest handle the encoding
    const url = `${endpoint}/model/${params.modelId}/invoke`;
    
    const headers = await this.signRequest('POST', url, params.body);
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        ...headers,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: params.body,
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`AWS Bedrock error: ${response.status} ${response.statusText} - ${errorText}`);
    }

    return await response.text();
  }

  private async signRequest(method: string, url: string, body: string): Promise<Record<string, string>> {
    const urlObj = new URL(url);
    const host = urlObj.hostname;
    // Manually encode the pathname to match AWS expectations
    let pathname = urlObj.pathname;
    // Only encode : to %3A, AWS expects this specific encoding for model IDs
    pathname = pathname.replace(/:/g, '%3A');
    
    const now = new Date();
    const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, '');
    const dateStamp = amzDate.substr(0, 8);
    
    const canonicalHeaders = `host:${host}\nx-amz-date:${amzDate}\n`;
    const signedHeaders = 'host;x-amz-date';
    
    const payloadHash = createHash('sha256').update(body).digest('hex');
    
    const canonicalRequest = [
      method,
      pathname,
      '', // query string
      canonicalHeaders,
      signedHeaders,
      payloadHash,
    ].join('\n');
    
    const algorithm = 'AWS4-HMAC-SHA256';
    const credentialScope = `${dateStamp}/${this.region}/bedrock/aws4_request`;
    const stringToSign = [
      algorithm,
      amzDate,
      credentialScope,
      createHash('sha256').update(canonicalRequest).digest('hex'),
    ].join('\n');
    
    const signingKey = this.getSignatureKey(this.secretAccessKey, dateStamp, this.region, 'bedrock');
    const signature = createHmac('sha256', signingKey).update(stringToSign).digest('hex');
    
    const authorizationHeader = `${algorithm} Credential=${this.accessKeyId}/${credentialScope}, SignedHeaders=${signedHeaders}, Signature=${signature}`;
    
    return {
      'X-Amz-Date': amzDate,
      'Authorization': authorizationHeader,
    };
  }

  private getSignatureKey(key: string, dateStamp: string, regionName: string, serviceName: string): Buffer {
    const kDate = createHmac('sha256', `AWS4${key}`).update(dateStamp).digest();
    const kRegion = createHmac('sha256', kDate).update(regionName).digest();
    const kService = createHmac('sha256', kRegion).update(serviceName).digest();
    const kSigning = createHmac('sha256', kService).update('aws4_request').digest();
    return kSigning;
  }
}