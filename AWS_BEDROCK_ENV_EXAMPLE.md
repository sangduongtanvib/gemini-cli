# AWS Bedrock Environment Variables

## Required Environment Variables

```bash
export AWS_ACCESS_KEY_ID="your-access-key-id"
export AWS_SECRET_ACCESS_KEY="your-secret-access-key"
export AWS_REGION="us-east-1"
```

## Optional Environment Variables

```bash
# Override default AWS Bedrock model
export AWS_BEDROCK_MODEL="anthropic.claude-3-5-sonnet-20241022-v2:0"
```

## Available AWS Bedrock Models

### Claude 3 Family (Generally Available)
```bash
# Claude 3 Haiku (Fast, Cost-effective)
export AWS_BEDROCK_MODEL="anthropic.claude-3-haiku-20240307-v1:0"

# Claude 3 Sonnet (Balanced)
export AWS_BEDROCK_MODEL="anthropic.claude-3-sonnet-20240229-v1:0"

# Claude 3 Opus (Most Capable)
export AWS_BEDROCK_MODEL="anthropic.claude-3-opus-20240229-v1:0"
```

### Claude 3.5 Family (Latest)
```bash
# Claude 3.5 Sonnet (Most Recent)
export AWS_BEDROCK_MODEL="anthropic.claude-3-5-sonnet-20241022-v2:0"
```

### Claude 4 Family (Preview/Limited Access)
```bash
# Claude Sonnet 4 (Preview - requires special access)
export AWS_BEDROCK_MODEL="us.anthropic.claude-sonnet-4-20250514-v1:0"
```

## Usage Examples

### Basic Usage with Default Model
```bash
export AWS_ACCESS_KEY_ID="AKIAUZPNLRR7TYLYK5UE"
export AWS_SECRET_ACCESS_KEY="your-secret-key"
export AWS_REGION="us-east-1"

npm start -- --auth-type aws-bedrock --prompt "Hello World"
```

### Using Custom Model
```bash
export AWS_ACCESS_KEY_ID="AKIAUZPNLRR7TYLYK5UE"
export AWS_SECRET_ACCESS_KEY="your-secret-key"
export AWS_REGION="us-east-1"
export AWS_BEDROCK_MODEL="anthropic.claude-3-5-sonnet-20241022-v2:0"

npm start -- --auth-type aws-bedrock --prompt "Hello World"
```

### Interactive Mode
```bash
export AWS_ACCESS_KEY_ID="AKIAUZPNLRR7TYLYK5UE"
export AWS_SECRET_ACCESS_KEY="your-secret-key"
export AWS_REGION="us-east-1"
export AWS_BEDROCK_MODEL="anthropic.claude-3-haiku-20240307-v1:0"

npm run start
# Select option 4: AWS Bedrock
```

## Notes

- If `AWS_BEDROCK_MODEL` is not set, defaults to `anthropic.claude-3-haiku-20240307-v1:0`
- Model must be enabled in your AWS Bedrock account
- Different models have different capabilities and pricing
- Ensure model is available in your selected AWS region