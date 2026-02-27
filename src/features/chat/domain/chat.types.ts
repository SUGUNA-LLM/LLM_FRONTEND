export interface ChatRequest {
  /** text entered by the user (will be sent as `question` to the API) */
  query: string
  session_id: string | null
  /** public users start a temporary session; authenticated users persist */
  is_temporary: boolean
  /** optional language hint that the backend can use for better parsing */
  language?: string
}

export interface ChatMetadata {
  latency_ms: number
  model: string
  tokens_used: number
}

export interface ChatApiResponse {
  response: string
  session_id: string
  metadata: ChatMetadata
}


export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  metadata?: ChatMetadata
  timestamp: number
    reaction?: string   
}

export interface ChatRepository {
  sendMessage(req: ChatRequest): Promise<ChatApiResponse>
}
