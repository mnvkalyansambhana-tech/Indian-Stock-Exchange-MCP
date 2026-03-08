# Setup Guide - Claude Desktop Integration

This guide explains how to integrate the Indian Stock Exchange MCP Server with Claude Desktop.

## Table of Contents

1. [System Requirements](#system-requirements)
2. [API Configuration](#api-configuration)
3. [Windows Setup](#windows-setup)
4. [macOS Setup](#macos-setup)
5. [Linux Setup](#linux-setup)
6. [Verify Installation](#verify-installation)
7. [Troubleshooting](#troubleshooting)

---

## System Requirements

- **Claude Desktop** (latest version)
- **Node.js** v18 or higher
- **npm** v9 or higher
- **Git** (optional, for cloning)

### Check Your Versions

```bash
node --version    # Should show v18.0.0 or higher
npm --version     # Should show v9.0.0 or higher
```

---

## API Configuration

The ISE MCP Server requires an API key from the Indian Stock API service to function.

### Step 1: Get Your API Key

1. Visit [https://indianapi.in/](https://indianapi.in/)
2. Sign up for a free account
3. Generate your API key from the dashboard
4. Copy the API key

### Step 2: Configure with .env File

1. In the project root directory, copy the example file:

   ```bash
   cp .env.example .env
   ```

2. Open `.env` in a text editor:

   ```bash
   # On Windows (PowerShell)
   notepad .env

   # On macOS/Linux
   nano .env
   ```

3. Replace `your-api-key-here` with your actual API key:

   ```
   ISE_API_KEY=sk-live-xxxxxxxxxxxxxxxxxxxxxx
   ```

4. **IMPORTANT**: Never commit `.env` to version control. It's already in `.gitignore`.

### Step 3: Verify API Key Configuration

Test that your API key works:

```bash
npm run build
node build/index.js
```

You should see: `ISE MCP Server running on stdio`

If you see an error like `ISE_API_KEY environment variable is not set`, re-check that `.env` file has the correct API key.

---

### Step 1: Clone the Repository

```bash
git clone https://github.com/yourusername/Indian-Stock-Exchange-MCP.git
cd Indian-Stock-Exchange-MCP
```

Or download as ZIP and extract.

### Step 2: Install Dependencies

```bash
npm install
npm run build
```

### Step 3: Get the Full Path

Open PowerShell and note the absolute path:

```bash
cd Indian-Stock-Exchange-MCP
pwd
# Copy the path, e.g., C:\Users\YourName\Projects\Indian-Stock-Exchange-MCP
```

### Step 4: Update Claude Desktop Config

1. Open Claude Desktop
2. Click **Settings** (gear icon)
3. Click **Developer**
4. Click **Edit Config**

This opens `claude_desktop_config.json` in your editor.

### Step 5: Add MCP Server Configuration

Add this to your configuration:

```json
{
  "mcpServers": {
    "IndiaStockExchange": {
      "command": "node",
      "args": [
        "C:\\Path\\To\\Indian-Stock-Exchange-MCP\\build\\index.js"
      ]
    }
  }
}
```

**Important**: Replace `C:\Path\To\` with your actual path from Step 3.

### Step 6: Restart Claude Desktop

Close and reopen Claude Desktop completely.

### Step 7: Verify Connection

Look for a small icon next to the chat input in Claude Desktop. If the MCP server is connected, you'll see it in the tools list.

---

## macOS Setup

### Step 1: Clone the Repository

```bash
git clone https://github.com/yourusername/Indian-Stock-Exchange-MCP.git
cd Indian-Stock-Exchange-MCP
```

### Step 2: Install Dependencies

```bash
npm install
npm run build
```

### Step 3: Get the Full Path

```bash
pwd
# Copy the path, e.g., /Users/YourName/Projects/Indian-Stock-Exchange-MCP
```

### Step 4: Update Claude Desktop Config

1. Open Claude Desktop
2. Go to **Claude** > **Settings**
3. Click **Developer**
4. Click **Edit Config**

### Step 5: Add Configuration

```json
{
  "mcpServers": {
    "IndiaStockExchange": {
      "command": "node",
      "args": [
        "/Users/YourName/Projects/Indian-Stock-Exchange-MCP/build/index.js"
      ]
    }
  }
}
```

### Step 6: Restart Claude

Quit Claude completely (`Cmd+Q`) and reopen.

---

## Linux Setup

### Step 1: Clone Repository

```bash
git clone https://github.com/yourusername/Indian-Stock-Exchange-MCP.git
cd Indian-Stock-Exchange-MCP
```

### Step 2: Install Dependencies

```bash
npm install
npm run build
```

### Step 3: Find Configuration File

The config file location depends on your Linux distribution:

```bash
# Ubuntu/Debian
~/.config/Claude/claude_desktop_config.json

# Fedora/RHEL
~/.local/share/Claude/claude_desktop_config.json
```

### Step 4: Get Project Path

```bash
pwd
# Copy the path, e.g., /home/username/Indian-Stock-Exchange-MCP
```

### Step 5: Update Configuration

Edit your `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "IndiaStockExchange": {
      "command": "node",
      "args": [
        "/home/username/Indian-Stock-Exchange-MCP/build/index.js"
      ]
    }
  }
}
```

### Step 6: Restart Claude

```bash
# Kill any running Claude processes
pkill -f "Claude"

# Reopen Claude Desktop
```

---

## Verify Installation

### Test 1: Check Claude Desktop Tools

1. Open Claude Desktop
2. If you see a small icon next to the chat input, the MCP is connected
3. Try asking: **"What are the latest IPOs?"**

If Claude responds with real IPO data, the integration is successful!

### Test 2: Check Server Logs

In your project directory:

```bash
node build/index.js
```

You should see: `ISE MCP Server running on stdio`

If you see errors, check the [Troubleshooting](#troubleshooting) section.

---

## Troubleshooting

### Issue: "MCP Server Not Found"

**Cause**: The path in config file is incorrect.

**Solution**:
1. Verify the path exists: `ls build/index.js` (or `dir` on Windows)
2. Use absolute path (full path from root)
3. Check for typos in the config file
4. Restart Claude

### Issue: "Command 'node' not found"

**Cause**: Node.js is not in PATH.

**Solution**:
```bash
# Find Node.js location
which node          # macOS/Linux
where node.exe      # Windows

# Use full path in config:
"/usr/local/bin/node"  # macOS example
"C:\\Program Files\\nodejs\\node.exe"  # Windows example
```

### Issue: "Cannot find module '@modelcontextprotocol'"

**Cause**: Dependencies are not installed.

**Solution**:
```bash
cd Indian-Stock-Exchange-MCP
npm install
npm run build
```

### Issue: "API Key error 401"

**Cause**: Invalid or expired API key.

**Solution**:
1. Get a new key from [Indian Stock Market API](https://indianapi.in/indian-stock-market)
2. Update `src/index.ts` with the new key
3. Rebuild: `npm run build`
4. Restart Claude

### Issue: Port Already in Use

**Cause**: Another process is using the port.

**Solution**:
```bash
# Find process using the port (macOS/Linux)
lsof -i :3000

# Kill the process
kill -9 <PID>
```

### Issue: Permission Denied

**Cause**: Missing execute permissions.

**Solution**:
```bash
# macOS/Linux
chmod +x build/index.js
```

---

## Advanced Configuration

### Custom Environment Variables

Create a `.env` file in the project root:

```env
API_KEY=your_api_key_here
DEBUG=true
LOG_LEVEL=debug
```

### Multiple MCP Servers

If you have other MCP servers, add them to the same config:

```json
{
  "mcpServers": {
    "IndiaStockExchange": {
      "command": "node",
      "args": ["/path/to/build/index.js"]
    },
    "OtherServer": {
      "command": "node",
      "args": ["/path/to/other/server/index.js"]
    }
  }
}
```

---

## Getting Help

If you're stuck:

1. Check the [main README.md](../README.md)
2. Review the [API Reference](./API_REFERENCE.md)
3. Check [Architecture](./ARCHITECTURE.md)
4. Open an issue on GitHub

---

## Next Steps

Once set up:
- Read [API_REFERENCE.md](./API_REFERENCE.md) to learn all tools
- Check [examples/](../examples/) for usage patterns
- Start querying stock data in Claude!

---

**Successfully set up? Great! Start using the Indian Stock Exchange MCP Server!**
