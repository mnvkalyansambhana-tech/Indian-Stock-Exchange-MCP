# Examples Directory

This folder contains examples and configuration files for using the Indian Stock Exchange MCP Server.

## Files

### claude_desktop_config.json
Template configuration file for Claude Desktop. Copy this and update the path to your project.

**Usage:**
1. Edit the file and replace `/path/to/Indian-Stock-Exchange-MCP` with your actual project path
2. Copy to Claude Desktop config location:
   - Windows: `%APPDATA%\Claude\claude_desktop_config.json`
   - macOS: `~/Library/Application Support/Claude/claude_desktop_config.json`
   - Linux: `~/.config/Claude/claude_desktop_config.json`

See [../docs/SETUP.md](../docs/SETUP.md) for detailed instructions.

### BASIC_QUERIES.md
Common queries and examples of how to use the MCP Server with Claude.

**Includes:**
- Stock information queries
- Market data & news
- Historical analysis
- IPO information
- Investment analysis
- Commodity prices
- Corporate actions
- Company search

### ADVANCED_EXAMPLES.md (Coming Soon)
Advanced use cases and complex analysis scenarios.

---

## Quick Start

1. Set up Claude Desktop integration (see [../docs/SETUP.md](../docs/SETUP.md))
2. Open Claude Desktop
3. Try queries from [BASIC_QUERIES.md](./BASIC_QUERIES.md)
4. Explore more advanced examples once comfortable

---

## Example Queries

### Simple
```
"Show me Infosys stock details"
"What are trending stocks?"
"Get latest market news"
```

### With Parameters
```
"Get historical data for TCS for the past 1 year"
"Show me the target price for Reliance"
"Search for technology sector stocks"
```

### Complex Analysis
```
"Compare the PE ratios of TCS and Infosys over the past 5 years"
"Which upcoming IPOs are SMEs and what are their price ranges?"
"Show me stocks that had price shocks and their industry"
```

---

## Tips

- Start with simple queries from BASIC_QUERIES.md
- Claude will automatically pick the right tool(s)
- Ask follow-up questions to dive deeper
- Use exact stock names for better results
- Check API Reference for available parameters: [../docs/API_REFERENCE.md](../docs/API_REFERENCE.md)

---

## Need Help?

- Read [../docs/SETUP.md](../docs/SETUP.md) for setup issues
- Check [../docs/API_REFERENCE.md](../docs/API_REFERENCE.md) for tool details
- Review [../docs/ARCHITECTURE.md](../docs/ARCHITECTURE.md) to understand how it works
- Open an issue on GitHub if you find problems

---

**Ready to analyze Indian stocks? Start with BASIC_QUERIES.md!** 📈
