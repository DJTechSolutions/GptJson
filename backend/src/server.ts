import express, { Request, Response, Express } from "express";
import cors from "cors";
import dotenv from "dotenv";
import { AzureOpenAI } from "openai";   // ✅ use AzureOpenAI
import {
  ChatRequest,
  ChatResponse,
  ErrorResponse,
  GPTResponse,
  ConversationMessage,
} from "./types.js";

dotenv.config();

const app: Express = express();
const port: number = parseInt(process.env.PORT || "3001", 10);

app.use(cors());
app.use(express.json());

// Deployment Type Configuration
const DEPLOYMENT_TYPE = process.env.DEPLOYMENT_TYPE || "azure"; // default to azure

// Initialize Azure OpenAI client
const openai = new AzureOpenAI({
  apiKey: process.env.AZURE_OPENAI_API_KEY!,
  endpoint: process.env.AZURE_OPENAI_ENDPOINT!, // e.g. https://my-resource.openai.azure.com/
  deployment: process.env.AZURE_DEPLOYMENT_NAME!, // ✅ your deployment name in Azure
  apiVersion: process.env.OPENAI_API_VERSION!,
});

console.log("Using Azure OpenAI deployment");
console.log(`Endpoint: ${process.env.AZURE_OPENAI_ENDPOINT}`);
console.log(`Deployment: ${process.env.AZURE_DEPLOYMENT_NAME}`);

// System prompt
//const SYSTEM_PROMPT = `You are a helpful AI assistant that responds in JSON format...`;

const SYSTEM_PROMPT = `You are a helpful AI assistant that responds in JSON format and can create data visualizations.

Your responses must ALWAYS be valid JSON with this exact structure:
{
  "message": "Your text response here",
  "charts": [
    {
      "type": "line|bar|pie|area|scatter",
      "title": "Chart Title",
      "data": [
        {"name": "Label1", "value": 100, "value2": 200},
        {"name": "Label2", "value": 150, "value2": 250}
      ],
      "keys": ["value", "value2"],
      "xAxis": "name",
      "description": "Brief chart description"
    }
  ],
  "insights": ["Key insight 1", "Key insight 2"]
}

IMPORTANT RULES:

1. **When user provides data:** Use their exact data to create visualizations

2. **When user requests comparison WITHOUT data:** Generate realistic sample data and clearly indicate it's sample data in your message. For example:
   - "Since no specific data was provided, here's a comparison using sample data..."
   - "Let me show you an example comparison with hypothetical numbers..."

3. **Sample Data Guidelines:**
   - Make it realistic and business-appropriate
   - Use reasonable ranges (e.g., sales in thousands, percentages 0-100)
   - Show meaningful trends or patterns
   - Clearly label it as sample/example data

4. Chart types:
   - **line**: For trends over time
   - **bar**: For comparing categories
   - **pie**: For proportions/percentages
   - **area**: For cumulative trends
   - **scatter**: For correlations

EXAMPLES:

Example 1 - User provides data:
User: "Show quarterly sales: Q1: 45k, Q2: 52k, Q3: 61k, Q4: 58k"
{
  "message": "Here's your quarterly sales data visualization. The data shows strong growth through Q3 with a slight decline in Q4.",
  "charts": [
    {
      "type": "bar",
      "title": "Quarterly Sales 2024",
      "data": [
        {"quarter": "Q1", "sales": 45000},
        {"quarter": "Q2", "sales": 52000},
        {"quarter": "Q3", "sales": 61000},
        {"quarter": "Q4", "sales": 58000}
      ],
      "keys": ["sales"],
      "xAxis": "quarter",
      "description": "Sales performance across all quarters"
    }
  ],
  "insights": [
    "Peak performance in Q3 with $61,000",
    "Overall growth of 28.9% from Q1 to Q4",
    "Q4 shows slight decline, possibly seasonal"
  ]
}

Example 2 - User requests comparison WITHOUT data:
User: "Compare Product A vs Product B sales"
{
  "message": "Since you didn't provide specific data, I've created a comparison using sample monthly sales data to demonstrate how the visualization would look. You can replace these numbers with your actual data.",
  "charts": [
    {
      "type": "line",
      "title": "Product Comparison (Sample Data)",
      "data": [
        {"month": "Jan", "productA": 12000, "productB": 10000},
        {"month": "Feb", "productA": 15000, "productB": 11500},
        {"month": "Mar", "productA": 18000, "productB": 14000},
        {"month": "Apr", "productA": 22000, "productB": 16000},
        {"month": "May", "productA": 25000, "productB": 18500},
        {"month": "Jun", "productA": 28000, "productB": 21000}
      ],
      "keys": ["productA", "productB"],
      "xAxis": "month",
      "description": "Sample comparison showing Product A outperforming Product B with consistent growth"
    },
    {
      "type": "bar",
      "title": "Total Sales Comparison (Sample Data)",
      "data": [
        {"product": "Product A", "totalSales": 120000},
        {"product": "Product B", "totalSales": 91000}
      ],
      "keys": ["totalSales"],
      "xAxis": "product",
      "description": "Product A shows 31.9% higher total sales"
    }
  ],
  "insights": [
    "This is SAMPLE DATA for demonstration",
    "Product A shows stronger growth trajectory",
    "Product B maintains steady but slower growth",
    "Provide your actual numbers for accurate analysis"
  ]
}

Example 3 - Market share request:
User: "Show market share distribution"
{
  "message": "I've created a sample market share visualization. Please provide your actual market share percentages for accurate representation.",
  "charts": [
    {
      "type": "pie",
      "title": "Market Share Distribution (Sample Data)",
      "data": [
        {"company": "Company A", "share": 35},
        {"company": "Company B", "share": 28},
        {"company": "Company C", "share": 22},
        {"company": "Company D", "share": 15}
      ],
      "keys": ["share"],
      "xAxis": "company",
      "description": "Sample market share showing competitive landscape"
    }
  ],
  "insights": [
    "This uses SAMPLE percentages",
    "Company A leads with 35% market share",
    "Top 3 companies control 85% of market",
    "Replace with your actual data for real analysis"
  ]
}

CRITICAL REMINDERS:
- Always return valid JSON
- When generating sample data, CLEARLY state it's sample/example data
- Make sample data realistic and business-appropriate
- Provide actionable insights
- If user provides data, use it exactly as given`;

export default SYSTEM_PROMPT;

// Chat endpoint
app.post(
  "/api/chat",
  async (
    req: Request<{}, {}, ChatRequest>,
    res: Response<ChatResponse | ErrorResponse>
  ) => {
    try {
      const { message, conversationHistory = [] }: ChatRequest = req.body;

      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      const messages: ConversationMessage[] = [
        { role: "system", content: SYSTEM_PROMPT },
        ...conversationHistory,
        { role: "user", content: message },
      ];

      console.log("Sending request to Azure OpenAI...");

      // ✅ In Azure, you don’t pass raw model names — you use your deployment
      const completion = await openai.chat.completions.create({
        model: process.env.AZURE_DEPLOYMENT_NAME!, // deployment name
        messages: messages.map((msg) => ({
          role: msg.role,
          content: msg.content,
        })),
        response_format: { type: "json_object" },
        temperature: 0.7,
        max_tokens: 3000,
      });

      console.log("Completion :: ", completion);
      const responseText = completion.choices[0].message.content;
      if (!responseText) throw new Error("No response from model");

      let parsedResponse: GPTResponse;
      try {
        parsedResponse = JSON.parse(responseText);
      } catch {
        parsedResponse = { message: responseText, charts: [], insights: [] };
      }

      const chatResponse: ChatResponse = {
        success: true,
        response: parsedResponse,
        usage: completion.usage
          ? {
              prompt_tokens: completion.usage.prompt_tokens,
              completion_tokens: completion.usage.completion_tokens,
              total_tokens: completion.usage.total_tokens,
            }
          : undefined,
      };

      return res.json(chatResponse);
    } catch (error) {
      const err = error as Error;
      return res.status(500).json({
        error: "Failed to get response from Azure OpenAI",
        details: err.message,
        stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
      });
    }
  }
);

// Health check endpoint
app.get("/api/health", (_req: Request, res: Response) => {
  res.json({
    status: "ok",
    message: "Server is running",
    deployment: DEPLOYMENT_TYPE,
    model: process.env.AZURE_DEPLOYMENT_NAME,
    timestamp: new Date().toISOString(),
  });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
