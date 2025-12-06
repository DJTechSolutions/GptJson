// Chart Types
export type ChartType = 'line' | 'bar' | 'pie' | 'area' | 'scatter';

export interface ChartDataPoint {
  [key: string]: string | number;
}

export interface ChartConfig {
  type: ChartType;
  title: string;
  data: ChartDataPoint[];
  keys: string[];
  xAxis: string;
  description?: string;
}

// GPT Response Types
export interface GPTResponse {
  message: string;
  charts: ChartConfig[];
  insights: string[];
}

// API Request/Response Types
export interface ConversationMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface ChatRequest {
  message: string;
  conversationHistory?: ConversationMessage[];
}

export interface ChatResponse {
  success: boolean;
  response: GPTResponse;
  usage?: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

export interface ErrorResponse {
  error: string;
  details?: string;
  stack?: string;
}

// OpenAI Types
export interface OpenAIUsage {
  prompt_tokens: number;
  completion_tokens: number;
  total_tokens: number;
}