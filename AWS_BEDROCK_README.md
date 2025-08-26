# AWS Bedrock Integration for Gemini CLI

Đã thêm hỗ trợ AWS Bedrock (Claude models) vào Gemini CLI với scope tối thiểu.

## 🔧 Thay đổi đã thực hiện

### 1. Core Package (`packages/core/src/core/contentGenerator.ts`)
- Thêm `USE_AWS_BEDROCK` vào `AuthType` enum
- Mở rộng `ContentGeneratorConfig` với các field AWS:
  - `awsAccessKeyId`
  - `awsSecretAccessKey` 
  - `awsRegion`
- Cập nhật `createContentGeneratorConfig()` để đọc AWS credentials từ env vars
- Cập nhật `createContentGenerator()` để khởi tạo AWSBedrockProvider

### 2. Models Configuration (`packages/core/src/config/models.ts`)
- Thêm `DEFAULT_BEDROCK_CLAUDE_MODEL = 'us.anthropic.claude-sonnet-4-20250514-v1:0'`

### 3. AWS Bedrock Provider (`packages/core/src/providers/aws-bedrock-provider.ts`)
- Implementation đầy đủ cho AWS Bedrock API
- Hỗ trợ Claude models thông qua Bedrock
- AWS Signature V4 authentication
- Chuyển đổi format giữa Gemini API và Claude API
- Xử lý streaming (hiện tại fallback về non-streaming)

## 🚀 Cách sử dụng

### 1. Set Environment Variables
```bash
export AWS_ACCESS_KEY_ID="YOUR_AWS_ACCESS_KEY_ID"
export AWS_SECRET_ACCESS_KEY="YOUR_AWS_SECRET_ACCESS_KEY"
export AWS_DEFAULT_REGION="us-east-1"
```

### 2. Sử dụng Bedrock model
```bash
# Với model cụ thể
gemini --auth-type aws-bedrock --model "us.anthropic.claude-sonnet-4-20250514-v1:0" -p "Hello!"

# Sử dụng model mặc định
gemini --auth-type aws-bedrock -p "Hello!"
```

## 📋 Cần thêm để hoàn thiện

### CLI Package Integration
Cần cập nhật CLI package để:
1. **Thêm CLI argument parsing** cho `--auth-type aws-bedrock`
2. **Cập nhật authentication flow** trong config parsing
3. **Thêm validation** cho AWS credentials
4. **Documentation** cho AWS Bedrock usage

### File cần chỉnh sửa:
- `packages/cli/src/config/config.ts` - Thêm argument parsing
- `packages/cli/src/config/auth.ts` - Thêm auth validation
- `docs/cli/authentication.md` - Thêm documentation

### Example Integration:
```typescript
// packages/cli/src/config/config.ts
if (argv.authType === 'aws-bedrock') {
  authType = AuthType.USE_AWS_BEDROCK;
}
```

## 🧪 Testing

Chạy test script:
```bash
./test-bedrock.sh
```

## 🔒 Security Notes

- AWS credentials được đọc từ environment variables
- Không hard-code credentials trong code
- Sử dụng AWS IAM roles trong production
- Cần permission `bedrock:InvokeModel` cho Claude models

## 🎯 Scope Implementation

✅ **Completed** (Minimal scope):
- AuthType enum extension
- ContentGeneratorConfig extension  
- AWS Bedrock Provider implementation
- Model configuration
- Build success

🔄 **Next Steps** (CLI integration):
- CLI argument parsing
- Authentication flow integration
- End-to-end testing
- Documentation updates

Implementation này đã sẵn sàng để tích hợp với CLI package để hoàn thành tính năng AWS Bedrock support!