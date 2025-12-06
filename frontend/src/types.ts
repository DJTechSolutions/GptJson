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

// Message Types
export interface MessageContent {
  message: string;
  charts: ChartConfig[];
  insights: string[];
}

export interface Message {
  role: 'user' | 'assistant';
  content: MessageContent;
  timestamp: Date;
  usage?: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

// API Types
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
  response: MessageContent;
  usage?: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

export interface ErrorResponse {
  error: string;
  details?: string;
}