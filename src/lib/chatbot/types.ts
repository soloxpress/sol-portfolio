// Type definitions for chatbot (Phase 2)

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export interface ChatRequest {
  message: string;
  conversationId?: string;
}

export interface ChatResponse {
  message: string;
  conversationId: string;
  sources?: string[]; // Optional: cite which knowledge sources were used
}

export interface RetrievalResult {
  content: string;
  source: string;
  relevanceScore: number;
}

// Error types
export class ChatbotError extends Error {
  constructor(
    message: string,
    public code: "OUT_OF_SCOPE" | "NO_DATA" | "RATE_LIMIT" | "INTERNAL_ERROR"
  ) {
    super(message);
    this.name = "ChatbotError";
  }
}
