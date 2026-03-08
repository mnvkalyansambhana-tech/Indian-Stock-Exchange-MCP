# Architecture Guide

Technical documentation of the Indian Stock Exchange MCP Server codebase.

## Table of Contents

- [System Architecture](#system-architecture)
- [Code Structure](#code-structure)
- [Component Overview](#component-overview)
- [Data Flow](#data-flow)
- [Technology Stack](#technology-stack)
- [Design Patterns](#design-patterns)
- [How to Extend](#how-to-extend)

---

## System Architecture

```
┌─────────────────────────────────────────────────────┐
│           Claude Desktop / MCP Client                │
└─────────────────────────────────────────────────────┘
                         │
                         │ stdio (JSON-RPC)
                         ▼
┌─────────────────────────────────────────────────────┐
│   Indian Stock Exchange MCP Server                   │
│  ┌──────────────────────────────────────────────┐  │
│  │         McpServer (Main Entry)               │  │
│  │  - Manages tool registration                 │  │
│  │  - Handles MCP protocol communication        │  │
│  └──────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────┘
                         │
                         │ HTTP/API calls
                         ▼
┌─────────────────────────────────────────────────────┐
│   Indian Stock Market API                           │
│   (https://stock.indianapi.in)                      │
│  - Stock data endpoints                             │
│  - Market data endpoints                            │
│  - News & announcements endpoints                   │
└─────────────────────────────────────────────────────┘
```

---

## Code Structure

### File Organization

```
src/
├── index.ts           # Main server file (~250 lines)
│   ├── Imports & Setup
│   ├── McpServer initialization
│   ├── makeNWSRequest() - HTTP helper
│   ├── fetchPath() - Response formatter
│   └── 20+ Tool registrations
└── .env              # API key (git-ignored)

build/
└── index.js         # Compiled output
```

### index.ts Breakdown

**Lines 1-15: Imports & Constants**
```typescript
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const BASE_URL = "https://stock.indianapi.in";
const USER_AGENT = "ise-app/1.0";
```

**Lines 17-30: Server Setup**
```typescript
const server = new McpServer({
  name: "ISE",
  version: "1.0.0",
  capabilities: {
    resources: {},
    tools: {},
  },
});
```

**Lines 32-50: API Request Handler**
```typescript
async function makeNWSRequest<T>(url: string): Promise<T | null> {
  const headers = {
    'x-api-key': 'sk-live-...', // API key
  };
  // Fetch, error handling, JSON parsing
}
```

**Lines 52-75: Response Formatter**
```typescript
type TextResult = { content: Array<{ type: "text"; text: string }> };

async function fetchPath(path: string): Promise<TextResult> {
  // Calls makeNWSRequest()
  // Formats response
  // Returns as text content
}
```

**Lines 77-290: Tool Registration**
```typescript
server.tool(
  "get-ipo-data",      // Tool name
  "Get IPO data",      // Description
  {},                  // Parameters (Zod schema)
  async () => fetchPath('/ipo')  // Handler
);

server.tool(
  "get-stock-details",
  "Get stock details",
  { name: z.string() },  // Parameter validation
  async ({ name }) => fetchPath(`/stock?name=${encodeURIComponent(name)}`)
);

// ... 18+ more tools
```

**Lines 292-300: Main & Transport**
```typescript
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("ISE MCP Server running on stdio");
}

main().catch(err => {
  console.error("Fatal error:", err);
  process.exit(1);
});
```

---

## Component Overview

### 1. McpServer
**Role**: Core MCP protocol handler  
**Source**: `@modelcontextprotocol/sdk`  
**Responsibilities**:
- Register tools
- Manage client connections
- Handle tool invocations
- Manage lifecycle

### 2. StdioServerTransport
**Role**: Communication layer  
**Source**: `@modelcontextprotocol/sdk`  
**Responsibilities**:
- JSON-RPC protocol over stdio
- Bidirectional messaging
- Error propagation

### 3. Zod
**Role**: Schema validation  
**Source**: `zod` library  
**Responsibilities**:
- Validate tool parameters
- Type-safe runtime checking
- Error messages for invalid inputs

### 4. makeNWSRequest()
**Role**: HTTP client  
**Responsibilities**:
- Build API URLs
- Add authentication headers
- Make HTTP requests
- Handle errors gracefully
- Return parsed JSON

### 5. fetchPath()
**Role**: Response adapter  
**Responsibilities**:
- Call makeNWSRequest()
- Format response for MCP
- Return TextResult type
- Handle errors

---

## Data Flow

### Request Flow

```
User Query
    ↓
Claude Desktop (interprets natural language)
    ↓
Claude invokes MCP tool (e.g., "get-stock-details")
    ↓
MCP Server receives tool invocation (stdio)
    ↓
Tool handler executed:
  1. Extract parameters
  2. Validate with Zod
  3. Build API URL
  4. Call makeNWSRequest()
  5. Format with fetchPath()
  6. Return TextResult
    ↓
Response sent back to Claude (via stdio)
    ↓
Claude processes and presents to user
    ↓
User sees formatted stock data
```

### Example: get-stock-details

```
Input: User asks "What's Infosys stock price?"
  ↓
Claude detects → calls get-stock-details(name="Infosys")
  ↓
Server handler:
  1. Validates: name is a string ✓
  2. Builds URL: /stock?name=Infosys
  3. Calls makeNWSRequest(url)
  4. Gets JSON response from API
  5. Calls fetchPath('/stock?name=Infosys')
  6. Returns: { content: [{ type: "text", text: "{...json...}" }] }
  ↓
Claude receives response → Formats for display
  ↓
User sees: "Infosys is trading at ₹..."
```

---

## Technology Stack

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| **Runtime** | Node.js | 18+ | JavaScript execution |
| **Language** | TypeScript | 5.8+ | Type safety |
| **MCP SDK** | @modelcontextprotocol/sdk | 1.8+ | Protocol implementation |
| **Validation** | Zod | 3.24+ | Schema validation |
| **HTTP** | fetch (native) | - | API requests |
| **Build** | tsc | bundled | TypeScript compilation |

---

## Design Patterns

### 1. DRY (Don't Repeat Yourself)

**Problem**: Each tool repeats the same pattern:
- Build URL with parameters
- Call API
- Format response

**Solution**: Created `fetchPath()` helper

```typescript
// Before: Repeated pattern
server.tool("get-news", ..., async () => {
  const url = BASE_URL + '/news';
  const result = await makeNWSRequest(url);
  return format_response(result);
});

// After: DRY with fetchPath()
server.tool("get-news", ..., async () => fetchPath('/news'));
```

### 2. Type Safety

**Use of Zod** for runtime validation:

```typescript
server.tool(
  "get-stock-details",
  "Get stock details",
  { name: z.string().describe("Stock name") },  // ← Validates at runtime
  async ({ name }) => fetchPath(`/stock?name=${encodeURIComponent(name)}`)
);
```

Benefits:
- Compile-time types (TypeScript)
- Runtime validation (Zod)
- Auto-generating error messages
- Self-documenting parameters

### 3. Error Handling

**Graceful degradation**:

```typescript
async function makeNWSRequest<T>(url: string): Promise<T | null> {
  try {
    // API call
  } catch (error) {
    console.error("Error making request:", error);
    return null;  // Return null instead of throwing
  }
}

async function fetchPath(path: string): Promise<TextResult> {
  const result = await makeNWSRequest(url);
  
  if (!result) {
    return {
      content: [{
        type: "text",
        text: `Failed to retrieve data from ${path}`
      }]
    };
  }
  
  return { content: [{ type: "text", text: JSON.stringify(result) }] };
}
```

### 4. Builder Pattern (Tool Registration)

```typescript
server.tool(
  name,          // ← Identifier
  description,   // ← For Claude context
  parameters,    // ← Input schema (Zod)
  handler        // ← Implementation
);
```

This fluent interface makes tools easy to register and maintain.

---

## How to Extend

### Adding a New Tool

**Step 1: Identify the API endpoint**

Visit [Indian Stock Market API docs](https://indianapi.in/indian-stock-market) and find endpoint.

**Step 2: Add tool registration**

```typescript
server.tool(
  "get-my-new-tool",                    // Tool name
  "Get my new data",                    // Description
  {
    param1: z.string().describe("Parameter description"),
    param2: z.number().optional()
  },
  async ({ param1, param2 }) => {
    // Build path with parameters
    const path = `/my-endpoint?param1=${encodeURIComponent(param1)}`;
    
    // Use fetchPath helper or custom logic
    return fetchPath(path);
  }
);
```

**Step 3: Build and test**

```bash
npm run build
node build/index.js  # Test locally
```

**Step 4: Update docs**

- Add to [API_REFERENCE.md](./API_REFERENCE.md)
- Update [README.md](../README.md)

### Modifying Error Handling

Edit `makeNWSRequest()` to add custom error handling:

```typescript
async function makeNWSRequest<T>(url: string): Promise<T | null> {
  const headers = { 'x-api-key': process.env.API_KEY };
  
  try {
    const response = await fetch(url, { headers });
    
    if (response.status === 401) {
      console.error("Unauthorized: Invalid API key");
      // Custom handling for auth errors
    }
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json() as T;
  } catch (error) {
    console.error("Error making NWS request:", error);
    return null;
  }
}
```

### Adding Request Caching

```typescript
const cache = new Map<string, any>();

async function makeNWSRequest<T>(url: string): Promise<T | null> {
  // Check cache first
  if (cache.has(url)) {
    return cache.get(url);
  }
  
  // Make request
  const response = await fetch(url, { headers });
  const data = await response.json();
  
  // Cache for 5 minutes
  cache.set(url, data);
  setTimeout(() => cache.delete(url), 5 * 60 * 1000);
  
  return data;
}
```

---

## Testing

### Manual Testing

```bash
# Start server
node build/index.js

# In another terminal, test with curl
curl -X POST http://localhost:3000/tools/get-news
```

### Integration Testing

Tools can be tested through Claude Desktop:
1. Open Claude Desktop
2. Ask natural language queries
3. Verify responses match expected data

---

## Performance Considerations

1. **API Rate Limiting**: Base API has rate limits (check docs)
2. **Response Time**: Depends on API response time (typically 200-500ms)
3. **Memory**: Each tool response loaded into memory
4. **Concurrent Requests**: Node.js handles efficiently with async/await

### Optimization Ideas

- Add caching layer
- Batch API requests
- Implement streaming responses
- Add API request queuing

---

## Security

### Current Implementation

✅ API key stored in code (provided by API provider)  
✅ HTTPS only (API uses HTTPS)  
✅ Stdio transport (secure by default with Claude Desktop)  
✅ Input validation with Zod  

### Improvements

- Move API key to environment variable
- Implement request signing
- Add rate limiting per client
- Sanitize error messages in production

---

## Troubleshooting Code Issues

### TypeScript Errors

```bash
# Check for type errors
npx tsc --noEmit

# Clear and rebuild
rm -rf build
npm run build
```

### Runtime Errors

```bash
# Enable debug logging
DEBUG=* node build/index.js

# Check stderr output
node build/index.js 2>&1 | tee debug.log
```

---

## Next Steps

- Read [SETUP.md](./SETUP.md) for integration
- Check [API_REFERENCE.md](./API_REFERENCE.md) for tool details
- Review [examples/](../examples/) for usage patterns

---

**Architecture Version**: 1.0  
**Last Updated**: March 2026
