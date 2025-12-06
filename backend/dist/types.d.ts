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
export interface GPTResponse {
    message: string;
    charts: ChartConfig[];
    insights: string[];
}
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
export interface OpenAIUsage {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
}
//# sourceMappingURL=types.d.ts.map