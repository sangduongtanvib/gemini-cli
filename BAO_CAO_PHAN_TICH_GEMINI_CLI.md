# BÁO CÁO PHÂN TÍCH: KIẾN TRÚC VÀ KỸ THUẬT PROMPT ENGINEERING CỦA GEMINI-CLI

**Ngày:** 27/08/2025  
**Tác giả:** Phân tích kỹ thuật dựa trên source code  
**Repository:** gemini-cli (Google)  

---

## TÓM TẮT EXECUTIVE

Gemini-CLI là một AI agent framework có kiến trúc độc đáo, **không sử dụng knowledge base** truyền thống nhưng vẫn đạt hiệu suất cao thông qua **embedded expertise** và **dynamic context management**. Báo cáo này phân tích hai khía cạnh quan trọng:

1. **Cơ chế tạo giải pháp tối ưu** cho dự án mới mà không cần knowledge base
2. **Chiến lược xử lý tác vụ lớn** vượt quá giới hạn token của LLM

---

## PHẦN I: CƠ CHẾ TẠO GIẢI PHÁP TỐI ƯU KHÔNG CẦN KNOWLEDGE BASE

### 1.1 EMBEDDED EXPERTISE - KỸ THUẬT NỀN TẢNG

#### 1.1.1 Technology Stack Intelligence

**Dẫn chứng từ source code:**
```typescript
// File: packages/core/src/core/prompts.ts (lines 82-89)
- **Websites (Frontend):** React (JavaScript/TypeScript) with Bootstrap CSS, 
  incorporating Material Design principles for UI/UX.
- **Back-End APIs:** Node.js with Express.js (JavaScript/TypeScript) or Python with FastAPI.
- **Full-stack:** Next.js (React/Node.js) using Bootstrap CSS and Material Design principles
- **CLIs:** Python or Go.
- **Mobile App:** Compose Multiplatform (Kotlin Multiplatform) or Flutter (Dart)
- **3d Games:** HTML/CSS/JavaScript with Three.js.
- **2d Games:** HTML/CSS/JavaScript.
```

**Điểm hay đáng tiền:**
- **Hardcoded best practices:** Thay vì để AI "suy nghĩ" về technology stack, prompt đã embed sẵn **industry standards** được kiểm chứng
- **Context-aware selection:** Recommendations thay đổi dựa trên loại application (web, mobile, game, CLI)
- **Modern stack focus:** Prioritize các công nghệ hiện đại (React, Next.js, Flutter) thay vì legacy technologies

#### 1.1.2 Scaffolding Automation

**Dẫn chứng:**
```typescript
// File: packages/core/src/core/prompts.ts (lines 90-94)
4. **Implementation:** When starting ensure you scaffold the application using 
'${ShellTool.Name}' for commands like 'npm init', 'npx create-react-app'. 
Aim for full scope completion.
```

**Điểm hay đáng tiền:**
- **Command expertise embedded:** AI biết exact commands để bootstrap projects
- **Tool integration:** Sử dụng ShellTool để execute scaffolding commands
- **Zero-configuration approach:** Users không cần biết specific setup commands

### 1.2 PROFESSIONAL WORKFLOW INTELLIGENCE

#### 1.2.1 Software Engineering Best Practices

**Dẫn chứng:**
```typescript
// File: packages/core/src/core/prompts.ts (lines 67-75)
## Software Engineering Tasks
1. **Understand:** Use '${GrepTool.Name}' and '${GlobTool.Name}' search tools extensively
2. **Plan:** Build a coherent and grounded plan with self-verification loop
3. **Implement:** Use available tools, adhering to project's established conventions
4. **Verify (Tests):** Identify correct test commands by examining 'README', 'package.json'
5. **Verify (Standards):** Execute project-specific build, linting commands
```

**Điểm hay đáng tiền:**
- **Structured methodology:** 5-step workflow đảm bảo quality và consistency
- **Tool orchestration:** Optimal sequence của tools cho different tasks
- **Self-verification loop:** Built-in testing và validation steps
- **Convention awareness:** Analyze existing codebase trước khi implement changes

#### 1.2.2 Real-world Engineering Patterns

**Dẫn chứng:**
```typescript
// File: packages/core/src/core/prompts.ts (lines 185-208)
<example>
user: Refactor the auth logic in src/auth.py to use the requests library instead of urllib.
model: 
First, I'll analyze the code and check for a test safety net before planning any changes.
[tool_call: ${GlobTool.Name} for path 'tests/test_auth.py']
[tool_call: ${ReadFileTool.Name} for absolute_path '/path/to/tests/test_auth.py']
Great, 'tests/test_auth.py' exists. With this safety net in place, I can safely plan.
I'll also confirm 'requests' is a dependency.
[tool_call: ${ReadFileTool.Name} for absolute_path '/path/to/requirements.txt']

Here's the plan:
1. Replace the 'urllib' calls with 'requests'
2. Add proper 'try...except' error handling  
3. Remove the old 'urllib' import
4. Run the project's linter and tests to verify

[Implementation with tools]
[tool_call: ${ShellTool.Name} for 'ruff check src/auth.py && pytest']
All checks passed. This is a stable checkpoint.
</example>
```

**Điểm hay đáng tiền:**
- **Risk-aware development:** Check tests trước khi modify code
- **Dependency verification:** Confirm libraries available trước khi use
- **Incremental approach:** Plan → Implement → Verify cycle
- **Quality gates:** Automated linting và testing sau mọi changes
- **Professional communication:** Clear explanation của approach

### 1.3 DYNAMIC CONTEXT DISCOVERY

#### 1.3.1 Project Convention Analysis

**Dẫn chứng:**
```typescript
// File: packages/core/src/core/prompts.ts (lines 52-58)
- **Conventions:** Rigorously adhere to existing project conventions when reading 
  or modifying code. Analyze surrounding code, tests, and configuration first.
- **Libraries/Frameworks:** NEVER assume a library/framework is available. 
  Verify its established usage within the project (check imports, configuration 
  files like 'package.json', 'Cargo.toml', 'requirements.txt', 'build.gradle')
- **Style & Structure:** Mimic the style (formatting, naming), structure, 
  framework choices, typing, and architectural patterns of existing code
```

**Điểm hay đáng tiền:**
- **Convention-first approach:** Analyze existing patterns trước khi suggest solutions
- **Multi-language support:** Understand different project types (npm, cargo, gradle, etc.)
- **Style consistency:** Maintain existing code style instead of imposing standards
- **Architectural awareness:** Respect existing design patterns

#### 1.3.2 Tool-based Intelligence Gathering

**Dẫn chứng từ tool ecosystem:**
```typescript
// File: packages/core/src/tools/ - Tool Registry
- GrepTool: Search for patterns in codebase
- GlobTool: Find files matching patterns  
- ReadFileTool/ReadManyFilesTool: Understand file contents
- WebSearchTool: Real-time information gathering
- MemoryTool: Project-specific memory management
```

**Điểm hay đáng tiền:**
- **Multi-modal discovery:** Combine file search, content analysis, và web search
- **Parallel execution:** Multiple tools chạy đồng thời để gather context
- **Incremental understanding:** Build knowledge progressively through tool usage
- **Real-time updates:** Web search tool provide current information

### 1.4 QUALITY ASSURANCE MECHANISMS

#### 1.4.1 Built-in Safety Protocols

**Dẫn chứng:**
```typescript
// File: packages/core/src/core/prompts.ts (lines 105-110)
## Security and Safety Rules
- **Explain Critical Commands:** Before executing commands that modify the file system
- **Security First:** Always apply security best practices. Never introduce code 
  that exposes, logs, or commits secrets, API keys, or other sensitive information
- **Respect User Confirmations:** If a user cancels a function call, respect their choice
```

**Điểm hay đáng tiền:**
- **Proactive safety:** Explain dangerous operations trước khi execute
- **Security-by-design:** Built-in awareness về security risks
- **User agency:** Respect user decisions và provide alternatives
- **Transparency:** Clear communication về potential impacts

---

## PHẦN II: CHIẾN LƯỢC XỬ LÝ TÁC VỤ LỚN VƯỢT QUÁ TOKEN LIMIT

### 2.1 HISTORY COMPRESSION SYSTEM

#### 2.1.1 Intelligent State Summarization

**Dẫn chứng:**
```typescript
// File: packages/core/src/core/prompts.ts (lines 304-320)
export function getCompressionPrompt(): string {
  return `
You are the component that summarizes internal chat history into a given structure.
When the conversation history grows too large, you will be invoked to distill 
the entire history into a concise, structured XML snapshot. This snapshot is 
CRITICAL, as it will become the agent's *only* memory of the past.

First, you will think through the entire history in a private <scratchpad>. 
Review the user's overall goal, the agent's actions, tool outputs, file 
modifications, and any unresolved questions.

After your reasoning is complete, generate the final <state_snapshot> XML object.
```

**Điểm hay đáng tiền:**
- **Structured compression:** XML format đảm bảo consistency và parseability
- **Critical information preservation:** Focus vào essential details for continuation
- **Reasoning transparency:** Scratchpad approach cho better decision making
- **State-centric design:** Maintain context về goals, actions, và current state

#### 2.1.2 State Snapshot Architecture

**Dẫn chứng:**
```typescript
// File: packages/core/src/core/prompts.ts (lines 321-350)
<state_snapshot>
    <overall_goal>
        <!-- Single, concise sentence describing user's high-level objective -->
    </overall_goal>
    <key_knowledge>
        <!-- Crucial facts, conventions, constraints to remember -->
        <!-- Build Command: `npm run build` -->
        <!-- Testing: Tests run with `npm test`. Test files must end in `.test.ts` -->
    </key_knowledge>
    <file_system_state>
        <!-- Files created, read, modified, deleted with critical learnings -->
        <!-- READ: `package.json` - Confirmed 'axios' is a dependency -->
        <!-- MODIFIED: `services/auth.ts` - Replaced 'jsonwebtoken' with 'jose' -->
    </file_system_state>
    <recent_actions>
        <!-- Summary of last few significant agent actions and outcomes -->
        <!-- Ran `grep 'old_function'` which returned 3 results in 2 files -->
    </recent_actions>
    <current_plan>
        <!-- Step-by-step plan with completion status -->
        <!-- 1. [DONE] Identify files using deprecated 'UserAPI' -->
        <!-- 2. [IN PROGRESS] Refactor UserProfile.tsx -->
    </current_plan>
</state_snapshot>
```

**Điểm hay đáng tiền:**
- **Multi-dimensional state tracking:** Goal, knowledge, files, actions, plans
- **Concrete examples:** Clear format specifications với real examples
- **Progress tracking:** Mark completed vs pending tasks
- **Contextual learning:** Capture discoveries về project structure và dependencies

### 2.2 SUBAGENT ARCHITECTURE

#### 2.2.1 Task Decomposition Strategy

**Dẫn chứng:**
```typescript
// File: packages/core/src/core/subagent.ts (lines 285-310)
export class SubAgentScope {
  static async create(
    name: string,
    runtimeContext: Config,
    promptConfig: PromptConfig,
    modelConfig: ModelConfig,
    runConfig: RunConfig,
    toolConfig?: ToolConfig,
    outputConfig?: OutputConfig,
  ): Promise<SubAgentScope>
}
```

**Điểm hay đáng tiền:**
- **Specialized agents:** Tạo focused agents cho specific tasks
- **Resource isolation:** Mỗi subagent có own context và tool access
- **Configurable scope:** Flexible tool và output configuration per agent
- **Hierarchical execution:** Parent agent coordinate multiple subagents

#### 2.2.2 Context State Management

**Dẫn chứng:**
```typescript
// File: packages/core/src/core/subagent.ts (lines 178-200)
export class ContextState {
  private state: Record<string, unknown> = {};
  
  set(key: string, value: unknown): void {
    this.state[key] = value;
  }
  
  get(key: string): unknown {
    return this.state[key];
  }
  
  get_keys(): string[] {
    return Object.keys(this.state);
  }
}
```

**Điểm hay đáng tiền:**
- **Dynamic state management:** Runtime variables cho subagent execution
- **Key-value flexibility:** Store arbitrary data types
- **State introspection:** Ability to query available state keys
- **Isolated contexts:** Each subagent có independent state space

### 2.3 PROGRESSIVE CONTEXT LOADING

#### 2.3.1 On-demand Discovery

**Dẫn chứng từ tool usage patterns:**
```typescript
// File: packages/core/src/core/prompts.ts (lines 244-252)
<example>
user: How do I update the user's profile information in this system?
model:
I'm not immediately sure. I'll search the codebase for terms like 'UserProfile', 
'updateProfile', or 'editUser' to find relevant files or API endpoints.
[tool_call: ${GrepTool.Name} for pattern 'UserProfile|updateProfile|editUser']
(After reviewing search results, found '/path/to/UserProfileService.java')
[tool_call: ${ReadFileTool.Name} for absolute_path '/path/to/UserProfileService.java']
It appears the `updateUserProfile` method is responsible for this...
</example>
```

**Điểm hay đáng tiền:**
- **Just-in-time learning:** Load context only when needed
- **Search-driven discovery:** Use pattern matching để find relevant code
- **Incremental understanding:** Build knowledge step by step
- **Targeted analysis:** Focus on specific functionality rather than broad scanning

#### 2.3.2 Hierarchical Memory System

**Dẫn chứng:**
```typescript
// File: packages/core/src/utils/memoryDiscovery.ts - Memory Discovery Service
// Searches for GEMINI.md files in hierarchical manner:
// 1. Current working directory  
// 2. Project root
// 3. User's home directory
// 4. Subdirectories
```

**Điểm hay đáng tiền:**
- **Layered context:** Global → Project → Component level memory
- **Automatic discovery:** Find relevant context files without manual specification  
- **Scalable approach:** Handle projects của different sizes
- **User customization:** Allow project-specific context configuration

### 2.4 TOKEN MANAGEMENT STRATEGIES

#### 2.4.1 Session Turn Limiting

**Dẫn chứng:**
```typescript
// File: packages/cli/src/nonInteractiveCli.ts (lines 70-78)
if (config.getMaxSessionTurns() >= 0 && turnCount > config.getMaxSessionTurns()) {
  throw new FatalTurnLimitedError(
    'Reached max session turns for this session. Increase the number of turns 
     by specifying maxSessionTurns in settings.json.'
  );
}
```

**Điểm hay đáng tiền:**
- **Configurable limits:** User control over session length
- **Graceful degradation:** Clear error messages với guidance
- **Resource management:** Prevent infinite loops hoặc runaway sessions
- **User education:** Explain how to adjust limits

#### 2.4.2 Compression Command Integration

**Dẫn chứng:**
```typescript
// File: packages/cli/src/ui/commands/compressCommand.ts
export const compressCommand: SlashCommand = {
  name: 'compress',
  altNames: ['summarize'],
  description: 'Compresses the context by replacing it with a summary.',
  action: async (context) => {
    const compressed = await context.services.config
      ?.getGeminiClient()
      ?.tryCompressChat(promptId, true);
    
    if (compressed) {
      ui.addItem({
        type: MessageType.COMPRESSION,
        compression: {
          originalTokenCount: compressed.originalTokenCount,
          newTokenCount: compressed.newTokenCount,
        },
      });
    }
  }
};
```

**Điểm hay đáng tiền:**
- **User-triggered compression:** Manual control over when to compress
- **Transparency:** Show token reduction statistics  
- **Alternative names:** Multiple ways để invoke same functionality
- **Error handling:** Graceful failure với informative messages

---

## PHẦN III: SO SÁNH VỚI CÁC APPROACH TRUYỀN THỐNG

### 3.1 Knowledge Base vs Embedded Expertise

| **Traditional RAG/Vector DB** | **Gemini-CLI Embedded Expertise** |
|-------------------------------|-----------------------------------|
| External vector database | Hardcoded best practices in prompt |
| Semantic search overhead | Direct access to curated knowledge |
| Retrieval accuracy issues | 100% relevant information |
| Storage và maintenance costs | Zero infrastructure overhead |
| Query latency | Instant access |

### 3.2 Context Management Approaches

| **Sliding Window** | **Full Context** | **Gemini-CLI Compression** |
|-------------------|------------------|---------------------------|
| Lose early context | Token limit issues | Structured state preservation |
| Simple implementation | Memory intensive | Intelligent summarization |
| Context discontinuity | Processing overhead | Continuous workflow |

---

## PHẦN IV: GIÁ TRỊ KINH TẾ VÀ KỸ THUẬT

### 4.1 Cost Efficiency

**Điểm đáng tiền:**
- **Zero infrastructure:** Không cần vector database, embedding services
- **Reduced API calls:** Embedded knowledge thay vì retrieval queries  
- **Optimal token usage:** Compression giảm token consumption
- **Faster response:** Không có retrieval latency

### 4.2 Development Velocity

**Điểm đáng tiền:**
- **Instant scaffolding:** Zero-configuration project setup
- **Best practices by default:** Không cần research optimal approaches
- **Quality assurance built-in:** Automated testing và verification
- **Professional workflows:** Structured engineering processes

### 4.3 Scalability Benefits

**Điểm đáng tiền:**
- **Large project handling:** Compression enables unlimited project scope
- **Team collaboration:** Consistent approaches across developers
- **Knowledge preservation:** State snapshots maintain project understanding
- **Evolution support:** Embedded expertise có thể được updated

---

## KẾT LUẬN VÀ KHUYẾN NGHỊ

### Điểm Mạnh Nổi Bật

1. **Revolutionary Architecture:** Thay thế knowledge base bằng embedded expertise
2. **Professional Grade Workflows:** Engineering best practices được hardcode
3. **Intelligent Context Management:** Compression và subagent strategies
4. **Cost-Effective Solution:** Zero infrastructure overhead cho knowledge management
5. **Real-world Applicability:** Proven patterns trong production environment

### Điểm Đáng Học Hỏi

1. **Prompt Engineering as Software Engineering:** Treat prompts như production code
2. **Embedded Knowledge Strategy:** Curate và crystallize expertise thành instructions
3. **Tool Orchestration:** Design tools để work together effectively
4. **State Management:** Think about long-term context preservation
5. **User Experience:** Balance automation với user control

### Khuyến Nghị Cho Các Dự Án Tương Tự

1. **Invest in Prompt Engineering:** Treat it as critical system component
2. **Design for Scale:** Plan token management từ beginning
3. **Embed Domain Expertise:** Hardcode best practices thay vì rely on training
4. **Tool-First Approach:** Build capabilities through composable tools
5. **User-Centric Design:** Respect user agency trong automated systems

---

**Ghi chú:** Báo cáo này dựa trên phân tích source code chi tiết của gemini-cli repository. Tất cả dẫn chứng đều có reference cụ thể đến files và line numbers trong codebase.