# Basic Query Examples

Examples of common queries you can ask Claude with the Indian Stock Exchange MCP Server.

## Stock Information Queries

### Get Stock Details

```
Q: "Tell me about TCS stock"
→ Tool: get-stock-details(name="TCS")
→ Response: Current price, market cap, PE ratio, etc.

Q: "What's the price of Reliance Industries?"
→ Tool: get-stock-details(name="Reliance Industries")
→ Response: Stock details with pricing

Q: "Get me information on HDFC Bank"
→ Tool: get-stock-details(name="HDFC Bank")
→ Response: Current trading data
```

### Trending Stocks

```
Q: "Which stocks are trending today?"
→ Tool: get-trending-stocks()
→ Response: List of top trending stocks with prices

Q: "Show me the top movers in the market"
→ Tool: get-trending-stocks()
→ Response: Stocks with biggest movements

Q: "What stocks are being actively traded right now?"
→ Tool: get-nse-most-active() / get-bse-most-active()
→ Response: Most active stocks on each exchange
```

### 52-Week Highs/Lows

```
Q: "Show me stocks at 52-week highs"
→ Tool: get-52-week-high-low()
→ Response: Stocks near or at yearly highs

Q: "Which stocks are at their yearly lows?"
→ Tool: get-52-week-high-low()
→ Response: Stocks near yearly lows
```

---

## Market Data & News

### Latest News

```
Q: "What's the latest market news?"
→ Tool: get-news()
→ Response: Recent market news articles

Q: "Any important stock exchange announcements?"
→ Tool: get-news()
→ Response: Latest BSE/NSE announcements

Q: "Show me today's financial news"
→ Tool: get-news()
→ Response: Recent financial news updates
```

### Price Shockers

```
Q: "Show me stocks with unusual price movements"
→ Tool: get-price-shockers()
→ Response: Stocks with sharp price changes

Q: "Which stocks had price shocks today?"
→ Tool: get-price-shockers()
→ Response: Volatile stocks with details
```

---

## Historical Analysis

### Get Historical Data

```
Q: "Get 1-year historical data for Infosys"
→ Tool: get-historical-data(
    stock_name="Infosys",
    period="1yr",
    filter="default"
  )
→ Response: Historical prices and volumes

Q: "Show me 6-month price history for Wipro"
→ Tool: get-historical-data(
    stock_name="Wipro",
    period="6m",
    filter="price"
  )
→ Response: 6-month price data

Q: "Get 5-year PE ratio history for Bajaj Auto"
→ Tool: get-historical-data(
    stock_name="Bajaj Auto",
    period="5yr",
    filter="pe"
  )
→ Response: Historical PE ratios
```

### Historical Statistics

```
Q: "Get PE ratio history for HDFC Bank"
→ Tool: get-historical-stats(
    stock_name="HDFC Bank",
    stats="pe"
  )
→ Response: Historical PE ratios

Q: "Show me ROE trends for ICICI Bank"
→ Tool: get-historical-stats(
    stock_name="ICICI Bank",
    stats="roe"
  )
→ Response: Historical ROE data
```

---

## IPO Information

### Latest IPOs

```
Q: "What are the upcoming IPOs?"
→ Tool: get-ipo-data()
→ Response: List of upcoming IPOs with details

Q: "Show me IPOs opening for bidding"
→ Tool: get-ipo-data()
→ Response: IPOs with bidding dates and price ranges

Q: "What are the latest IPO news?"
→ Tool: get-ipo-data()
→ Response: Recent IPO-related information
```

---

## Investment Analysis

### Mutual Funds

```
Q: "Show available mutual funds"
→ Tool: get-mutual-funds()
→ Response: List of available MF options

Q: "Get details for Axis Blue Chip Fund"
→ Tool: get-mutual-fund-details(stock_name="Axis Blue Chip Fund")
→ Response: Fund details, NAV, performance

Q: "Search for large cap mutual funds"
→ Tool: search-mutual-funds(query="large cap")
→ Response: Matching mutual funds
```

### Stock Forecasts

```
Q: "What's the EPS forecast for Infosys?"
→ Tool: get-stock-forecasts(
    stock_id="INFY",
    measure_code="EPS",
    period_type="Annual",
    data_type="Estimates",
    age="Current"
  )
→ Response: EPS forecasts

Q: "Get target price for TCS"
→ Tool: get-stock-target-price(stock_id="TCS")
→ Response: Analyst target prices
```

---

## Commodities

### Commodity Prices

```
Q: "What's the gold price today?"
→ Tool: get-commodities()
→ Response: Current gold prices

Q: "Show me crude oil and natural gas prices"
→ Tool: get-commodities()
→ Response: Energy commodity prices

Q: "Get me metals prices"
→ Tool: get-commodities()
→ Response: Gold, silver, copper, aluminum prices
```

---

## Corporate Actions

### Dividends & Announcements

```
Q: "What corporate actions are planned for Reliance?"
→ Tool: get-corporate-actions(stock_name="Reliance")
→ Response: Dividends, bonus, splits, rights

Q: "Get recent announcements from TCS"
→ Tool: get-recent-announcements(stock_name="TCS")
→ Response: Recent company announcements
```

---

## Search & Discovery

### Industry Search

```
Q: "Show me technology sector stocks"
→ Tool: get-industry-search(query="technology")
→ Response: Tech companies in Indian stock market

Q: "Get banking sector stocks"
→ Tool: get-industry-search(query="banking")
→ Response: Banks and financial institutions

Q: "What pharmaceutical companies are listed?"
→ Tool: get-industry-search(query="pharmaceutical")
→ Response: Pharma companies
```

---

## Compound Queries

### Question Combinations

```
Q: "Compare Infosys and TCS - which is trending more?"
→ Tool 1: get-stock-details(name="Infosys")
→ Tool 2: get-stock-details(name="TCS")
→ Response: Compare both stocks

Q: "I'm interested in tech stocks. Show trending tech stocks and their 1-year history"
→ Tool 1: get-industry-search(query="technology")
→ Tool 2: get-trending-stocks()
→ Tool 3: get-historical-data(stock_name="...", period="1yr", filter="default")
→ Response: Tech stocks with historical analysis

Q: "What are the upcoming IPOs and which are SMEs?"
→ Tool: get-ipo-data()
→ Response: IPOs filtered by SME/Mainline status
```

---

## Tips for Better Results

1. **Be Specific**: Say "get me Tata Steel details" not just "tell me about stocks"
2. **Use Stock Names**: Use exact stock names as listed on BSE/NSE
3. **Specify Periods**: When asking for history, mention the timeframe
4. **Reference Data**: Ask Claude to compare or analyze data
5. **Follow Up**: Ask follow-up questions based on initial responses

---

## Natural Language Variations

The same query can be phrased many ways:

```
Same meaning, different phrasings:

1. "What's the TCS stock price?"
2. "Get me TCS details"
3. "Tell me about TCS stock"
4. "How much is TCS trading at?"
5. "Show TCS information"

Claude understands all of these and picks the right tool!
```

---

## Troubleshooting Queries

If a query doesn't work:

1. **Check spelling**: "Infosys" not "Infoysis"
2. **Use official names**: "Tata Steel" not "Tata"
3. **Be specific**: "Axis Bank" not "Axis"
4. **Check if stock exists**: Not all companies are listed
5. **Try different phrasing**: If one way doesn't work, rephrase

---

**Start with these examples and build on them!**
