# API Reference Guide

Complete documentation for all 20+ API tools provided by the Indian Stock Exchange MCP Server.

## Table of Contents

- [Stock Information](#stock-information)
- [Market Data](#market-data)
- [Historical & Analytics](#historical--analytics)
- [IPO & Corporate](#ipo--corporate)
- [Investments](#investments)
- [Commodities & Forecasts](#commodities--forecasts)
- [Search & Discovery](#search--discovery)
- [Response Format](#response-format)

---

## Stock Information

### get-stock-details

Get detailed information about a specific stock.

**Parameters:**
- `name` (string, required): Stock name (e.g., "Tata Steel", "Infosys")

**Example:**
```
Claude: "Get details for Tata Steel"
Tool Call: get-stock-details(name="Tata Steel")
Response: { ticker, symbol, price, market_cap, pe_ratio, ... }
```

**Common Stock Names:**
- Tata Steel
- Reliance
- Infosys
- TCS
- HDFC Bank
- Wipro
- Bajaj Auto

---

### get-trending-stocks

Get list of currently trending stocks.

**Parameters:**
- None

**Example:**
```
Claude: "Show me trending stocks"
Tool Call: get-trending-stocks()
Response: List of top trending stocks with prices and changes
```

**Returns:**
- Top gainers
- Most active
- Volatility indicators

---

### get-52-week-high-low

Get 52-week high and low prices for all tracked stocks.

**Parameters:**
- None

**Example:**
```
Claude: "What are the 52-week highs and lows?"
Tool Call: get-52-week-high-low()
Response: Stocks with yearly high/low prices
```

---

## Market Data

### get-news

Get latest Indian Stock Exchange news and updates.

**Parameters:**
- None

**Example:**
```
Claude: "Give me the latest market news"
Tool Call: get-news()
Response: Recent news articles from BSE/NSE
```

**Includes:**
- Market updates
- Corporate announcements
- regulatory changes
- Economic news

---

### get-price-shockers

Get stocks with unusual price movements (price shockers).

**Parameters:**
- None

**Example:**
```
Claude: "Show price shockers today"
Tool Call: get-price-shockers()
Response: Stocks with unusual volatility and price swings
```

---

### get-bse-most-active

Get most active stocks on BSE (Bombay Stock Exchange).

**Parameters:**
- None

**Example:**
```
Claude: "What's trading most on BSE?"
Tool Call: get-bse-most-active()
Response: Most active BSE stocks with volumes
```

---

### get-nse-most-active

Get most active stocks on NSE (National Stock Exchange).

**Parameters:**
- None

**Example:**
```
Claude: "Show NSE most active stocks"
Tool Call: get-nse-most-active()
Response: Most active NSE stocks with volumes
```

---

## Historical & Analytics

### get-historical-data

Get historical price data for a stock over a specified period.

**Parameters:**
- `stock_name` (string, required): Stock name
- `period` (string, required): Time period - `1m`, `6m`, `1yr`, `3yr`, `5yr`, `10yr`, `max`
- `filter` (string, required): Data filter - `default`, `price`, `pe`, `sm`, `evebitda`, `ptb`, `mcs`

**Example:**
```
Claude: "Get 1-year historical data for Infosys"
Tool Call: get-historical-data(
  stock_name="Infosys",
  period="1yr",
  filter="default"
)
Response: Historical prices, volumes, and metrics
```

**Filter Options:**
- `default` - Price and volume
- `price` - Basic price data
- `pe` - Price-to-Earnings ratio
- `sm` - Market sentiment
- `evebitda` - EV/EBITDA ratio
- `ptb` - Price-to-Book ratio
- `mcs` - Market cap size

---

### get-historical-stats

Get historical statistics for a stock.

**Parameters:**
- `stock_name` (string, required): Stock name
- `stats` (string, required): Statistic type (e.g., `pe`, `pb`, `eps`, `roe`, `roa`)

**Example:**
```
Claude: "Get historical PE ratio for TCS"
Tool Call: get-historical-stats(
  stock_name="TCS",
  stats="pe"
)
Response: Historical PE ratios over time
```

---

### get-stock-statement

Get stock statement data and financial metrics.

**Parameters:**
- `stock_name` (string, required): Stock name
- `stats` (string, required): Statement type - `revenue`, `profit`, `ebitda`, `assets`, `liabilities`

**Example:**
```
Claude: "Get revenue statement for Reliance"
Tool Call: get-stock-statement(
  stock_name="Reliance",
  stats="revenue"
)
Response: Revenue data over quarters/years
```

---

## IPO & Corporate

### get-ipo-data

Get information about upcoming and recent IPOs.

**Parameters:**
- None

**Example:**
```
Claude: "What are the latest IPOs?"
Tool Call: get-ipo-data()
Response: Upcoming IPOs with bidding dates and price ranges
```

**Includes:**
- IPO name and symbol
- Bidding dates
- Price range
- Expected listing date
- SME vs Mainline classification

---

### get-corporate-actions

Get corporate actions for a specific stock (dividends, splits, bonus, etc.).

**Parameters:**
- `stock_name` (string, required): Stock name

**Example:**
```
Claude: "What corporate actions are planned for HDFC?"
Tool Call: get-corporate-actions(stock_name="HDFC")
Response: Dividends, stock splits, bonus shares, rights issues
```

---

### get-recent-announcements

Get recent announcements from a company.

**Parameters:**
- `stock_name` (string, required): Stock name

**Example:**
```
Claude: "Get recent announcements from Wipro"
Tool Call: get-recent-announcements(stock_name="Wipro")
Response: Recent company announcements and disclosures
```

---

## Investments

### get-mutual-funds

Get list of available mutual funds.

**Parameters:**
- None

**Example:**
```
Claude: "Show available mutual funds"
Tool Call: get-mutual-funds()
Response: List of mutual funds with NAV and performance
```

---

### get-mutual-fund-details

Get detailed information about a specific mutual fund.

**Parameters:**
- `stock_name` (string, required): Mutual fund name (e.g., "Axis Blue Chip Fund")

**Example:**
```
Claude: "Get details for Axis Blue Chip Fund"
Tool Call: get-mutual-fund-details(stock_name="Axis Blue Chip Fund")
Response: Fund performance, holdings, expense ratio, NAV
```

---

### search-mutual-funds

Search mutual funds by name or category.

**Parameters:**
- `query` (string, required): Search query (e.g., "blue chip", "large cap", "technology")

**Example:**
```
Claude: "Search for blue chip mutual funds"
Tool Call: search-mutual-funds(query="blue chip")
Response: Matching mutual funds with details
```

---

## Commodities & Forecasts

### get-commodities

Get current data for commodities like gold, silver, crude oil, natural gas, etc.

**Parameters:**
- None

**Example:**
```
Claude: "What's the price of gold today?"
Tool Call: get-commodities()
Response: Commodities prices and movements
```

**Tracked Commodities:**
- Gold
- Silver
- Crude Oil
- Natural Gas
- Copper
- Aluminum

---

### get-stock-forecasts

Get stock forecasts and predictions.

**Parameters:**
- `stock_id` (string, required): Stock ID/Symbol (e.g., "INFY")
- `measure_code` (string, required): Metric - `EPS`, `DPS`, `CPS`, `CPX`, `EBI`, `EBT`, `GPS`, `GRM`, `NAV`, `NDT`, `NET`, `PRE`, `ROA`, `ROE`, `SAL`
- `period_type` (string, required): `Annual` or `Interim`
- `data_type` (string, required): `Actuals` or `Estimates`
- `age` (string, required): `OneWeekAgo`, `ThirtyDaysAgo`, `SixtyDaysAgo`, `NinetyDaysAgo`, `Current`

**Example:**
```
Claude: "Get EPS forecast for Infosys"
Tool Call: get-stock-forecasts(
  stock_id="INFY",
  measure_code="EPS",
  period_type="Annual",
  data_type="Estimates",
  age="Current"
)
Response: EPS forecasts and trends
```

**Measure Codes:**
- `EPS` - Earnings Per Share
- `DPS` - Dividend Per Share
- `ROE` - Return on Equity
- `ROA` - Return on Assets
- `NAV` - Net Asset Value

---

### get-stock-target-price

Get analyst target prices for stocks.

**Parameters:**
- `stock_id` (string, required): Stock ID/Symbol

**Example:**
```
Claude: "What's the target price for TCS?"
Tool Call: get-stock-target-price(stock_id="TCS")
Response: Analyst target prices and ratings
```

---

## Search & Discovery

### get-industry-search

Search for stocks by industry or sector.

**Parameters:**
- `query` (string, required): Industry/sector name (e.g., "technology", "banking", "pharma")

**Example:**
```
Claude: "Show technology sector stocks"
Tool Call: get-industry-search(query="technology")
Response: Technology sector stocks with data
```

**Example Sectors:**
- Technology
- Banking & Finance
- Pharmaceuticals
- FMCG
- Metals & Mining
- Energy
- Automobiles
- Real Estate

---

## Response Format

All API responses follow this format:

### Success Response

```json
{
  "content": [
    {
      "type": "text",
      "text": "JSON data with requested information"
    }
  ]
}
```

### Error Response

```json
{
  "content": [
    {
      "type": "text",
      "text": "Failed to retrieve data from /endpoint"
    }
  ]
}
```

---

## Quick Reference

### Common Patterns

**Get stock data:**
```
"Tell me about [STOCK NAME]"
→ get-stock-details(name="...")
```

**Historical analysis:**
```
"Get 1-year data for [STOCK]"
→ get-historical-data(stock_name="...", period="1yr", filter="default")
```

**Market overview:**
```
"Show trending stocks" / "What's in the news?"
→ get-trending-stocks() / get-news()
```

**Investment options:**
```
"Show [STOCK] future"
→ get-stock-forecasts(stock_id="...", ...)
```

---

## Error Handling

If you get "Failed to retrieve data" error:
1. Check stock name spelling
2. Verify the API key is valid
3. Check internet connection
4. Try again - API might be temporarily unavailable

---

## Rate Limiting

The API has the following rate limits:
- 100 requests per minute (burst)
- 1000 requests per hour (sustained)

If you exceed limits, wait before retrying.

---

## Additional Resources

- [Main README](../README.md)
- [Setup Guide](./SETUP.md)
- [Architecture](./ARCHITECTURE.md)
- [API Provider](https://indianapi.in/indian-stock-market)

---

**Last Updated**: March 2026
