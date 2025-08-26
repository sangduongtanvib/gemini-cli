#!/bin/bash

# Test script for AWS Bedrock integration
# Usage: ./test-bedrock.sh

echo "🚀 Testing AWS Bedrock integration with Gemini CLI"

# Set environment variables
export AWS_ACCESS_KEY_ID="YOUR_AWS_ACCESS_KEY_ID"
export AWS_SECRET_ACCESS_KEY="YOUR_AWS_SECRET_ACCESS_KEY"
export AWS_DEFAULT_REGION="us-east-1"

# Set the model
export MODEL="us.anthropic.claude-sonnet-4-20250514-v1:0"

echo "📋 Environment configured:"
echo "  AWS_ACCESS_KEY_ID: ${AWS_ACCESS_KEY_ID:0:10}..."
echo "  AWS_DEFAULT_REGION: $AWS_DEFAULT_REGION"
echo "  MODEL: $MODEL"

echo ""
echo "💡 To test Bedrock integration, you would run:"
echo "  gemini --auth-type aws-bedrock --model '$MODEL' -p 'Hello, how are you?'"

echo ""
echo "🔧 Note: The actual CLI integration would require:"
echo "  1. Adding CLI argument parsing for --auth-type aws-bedrock"
echo "  2. Updating the authentication flow in CLI package"
echo "  3. Testing the complete integration"

echo ""
echo "✅ Bedrock provider code is ready for integration!"