import dotenv from "dotenv";
import { z } from "zod";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

// Load environment variables from .env file
dotenv.config();

const BASE_URL = "https://stock.indianapi.in";
const USER_AGENT = "ise-app/1.0";

// Load API key from environment variable
const API_KEY = process.env.ISE_API_KEY;

if (!API_KEY) {
  console.error(
    "ERROR: ISE_API_KEY environment variable is not set. Please configure it in your .env file or system environment."
  );
  process.exit(1);
}

// Create server instance
const server = new McpServer({
  name: "ISE",
  version: "1.0.0",
  capabilities: {
    resources: {},
    tools: {},
  },
});

// Helper function for making NWS API requests
async function makeNWSRequest<T>(url: string): Promise<T | null> {
  const headers = {
    'x-api-key': API_KEY!,
  };

  try {
    const response = await fetch(url, { headers });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return (await response.json()) as T;
  } catch (error) {
    console.error("Error making NWS request:", error);
    return null;
  }
}


// Register API tools based on latest OpenAPI spec

// generic helper that fetches from a path and returns text or error
// This helper always returns plain text content, which is compatible with the
// MCP CallToolResult union because the discriminant `type` is the literal
// string "text".

type TextResult = { content: Array<{ type: "text"; text: string }> };

async function fetchPath(path: string): Promise<TextResult> {
  const url = BASE_URL + path;
  const result = await makeNWSRequest(url);

  if (!result) {
    return {
      content: [
        { type: "text", text: `Failed to retrieve data from ${path}` },
      ],
    };
  }

  return {
    content: [
      { type: "text", text: JSON.stringify(result, null, 2) },
    ],
  };
}

// /ipo
server.tool(
  "get-ipo-data",
  "Get IPO data",
  {},
  async () => fetchPath('/ipo'),
);

// /news
server.tool(
  "get-news",
  "Get Indian Stock Exchange News",
  {},
  async () => fetchPath('/news'),
);

// /stock?name=
server.tool(
  "get-stock-details",
  "Get details for a specific stock",
  {
    name: z.string().describe("Name of the stock (e.g. 'Tata Steel')"),
  },
  async ({ name }) => fetchPath(`/stock?name=${encodeURIComponent(name)}`),
);

// /trending
server.tool(
  "get-trending-stocks",
  "Get trending stocks",
  {},
  async () => fetchPath('/trending'),
);

// /statement?stock_name=&stats=
server.tool(
  "get-stock-statement",
  "Get stock statement data",
  {
    stock_name: z.string().describe("Name of the stock"),
    stats: z.string().describe("Statistics type"),
  },
  async ({ stock_name, stats }) =>
    fetchPath(`/statement?stock_name=${encodeURIComponent(stock_name)}&stats=${encodeURIComponent(stats)}`),
);

// /commodities
server.tool(
  "get-commodities",
  "Get commodities data",
  {},
  async () => fetchPath('/commodities'),
);

// /mutual_funds
server.tool(
  "get-mutual-funds",
  "Get mutual funds data",
  {},
  async () => fetchPath('/mutual_funds'),
);

// /price_shockers
server.tool(
  "get-price-shockers",
  "Get price shockers data",
  {},
  async () => fetchPath('/price_shockers'),
);

// /BSE_most_active
server.tool(
  "get-bse-most-active",
  "Get BSE most active stocks",
  {},
  async () => fetchPath('/BSE_most_active'),
);

// /NSE_most_active
server.tool(
  "get-nse-most-active",
  "Get NSE most active stocks",
  {},
  async () => fetchPath('/NSE_most_active'),
);

// /historical_data?stock_name=&period=&filter=
server.tool(
  "get-historical-data",
  "Get historical data for a stock",
  {
    stock_name: z.string().describe("Name of the stock"),
    period: z.string().describe("Time period (e.g. '1m', '6m', '1y')"),
    filter: z.string().describe("Filter criteria"),
  },
  async ({ stock_name, period, filter }) =>
    fetchPath(`/historical_data?stock_name=${encodeURIComponent(stock_name)}&period=${encodeURIComponent(period)}&filter=${encodeURIComponent(filter)}`),
);

// /industry_search?query=
server.tool(
  "get-industry-search",
  "Search industries",
  {
    query: z.string().describe("Search query for industries"),
  },
  async ({ query }) => fetchPath(`/industry_search?query=${encodeURIComponent(query)}`),
);

// /stock_forecasts with multiple params
server.tool(
  "get-stock-forecasts",
  "Get stock forecasts",
  {
    stock_id: z.string().describe("Stock ID"),
    measure_code: z.string().describe("Measure code"),
    period_type: z.string().describe("Period type"),
    data_type: z.string().describe("Data type"),
    age: z.string().describe("Age parameter"),
  },
  async ({ stock_id, measure_code, period_type, data_type, age }) =>
    fetchPath(`/stock_forecasts?stock_id=${encodeURIComponent(stock_id)}&measure_code=${encodeURIComponent(measure_code)}&period_type=${encodeURIComponent(period_type)}&data_type=${encodeURIComponent(data_type)}&age=${encodeURIComponent(age)}`),
);

// /historical_stats?stock_name=&stats=
server.tool(
  "get-historical-stats",
  "Get historical statistics for a stock",
  {
    stock_name: "string",
    stats: "string",
  } as any,
  async ({ stock_name, stats }: any) =>
    fetchPath(`/historical_stats?stock_name=${encodeURIComponent(stock_name)}&stats=${encodeURIComponent(stats)}`),
);

// /corporate_actions?stock_name=
server.tool(
  "get-corporate-actions",
  "Get corporate actions data",
  {
    stock_name: "string",
  } as any,
  async ({ stock_name }: any) =>
    fetchPath(`/corporate_actions?stock_name=${encodeURIComponent(stock_name)}`),
);

// /mutual_fund_search?query=
server.tool(
  "search-mutual-funds",
  "Search mutual funds",
  {
    query: "string",
  } as any,
  async ({ query }: any) => fetchPath(`/mutual_fund_search?query=${encodeURIComponent(query)}`),
);

// /stock_target_price?stock_id=
server.tool(
  "get-stock-target-price",
  "Get stock target price",
  {
    stock_id: "string",
  } as any,
  async ({ stock_id }: any) => fetchPath(`/stock_target_price?stock_id=${encodeURIComponent(stock_id)}`),
);

// /mutual_funds_details?stock_name=
server.tool(
  "get-mutual-fund-details",
  "Get mutual fund details",
  {
    stock_name: "string",
  } as any,
  async ({ stock_name }: any) => fetchPath(`/mutual_funds_details?stock_name=${encodeURIComponent(stock_name)}`),
);

// /recent_announcements?stock_name=
server.tool(
  "get-recent-announcements",
  "Get recent announcements for a stock",
  {
    stock_name: "string",
  } as any,
  async ({ stock_name }: any) => fetchPath(`/recent_announcements?stock_name=${encodeURIComponent(stock_name)}`),
);

// /fetch_52_week_high_low_data
server.tool(
  "get-52-week-high-low",
  "Fetch 52-week high/low data",
  {},
  async () => fetchPath('/fetch_52_week_high_low_data'),
);


async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("ISE MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error in main():", error);
  process.exit(1);
});
