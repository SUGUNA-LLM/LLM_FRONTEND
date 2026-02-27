import { httpClient } from '../../../core/http/httpClient'
import type { ChatRepository, ChatRequest, ChatApiResponse } from '../domain/chat.types'

/**
 * The backend exposes a couple of slightly different chat endpoints depending on
 * whether you hit the “RAG pipeline” (/chat) or the older authenticated
 * namespace (/api/user/chat).  We prefer the simpler `/chat` route; the
 * repository is responsible for shaping the domain request into the shape that
 * the server expects and choosing the correct path.  Keeping all mapping
 * logic here prevents any components or stores from knowing about the
 * conversion details.
 */
export class ChatApiRepository implements ChatRepository {
  async sendMessage(req: ChatRequest): Promise<ChatApiResponse> {
    // translate our domain model to the API schema
    const body: Record<string, unknown> = {
      question: req.query,
    }
    if (req.session_id != null) {
      body.session_id = req.session_id
    }
    if (req.language) {
      body.language = req.language
    }
    // older endpoint understood `is_temporary` – harmless if passed
    if (typeof req.is_temporary === 'boolean') {
      body.is_temporary = req.is_temporary
    }

    // NOTE: the server listens on /chat and also mirrors the same behavior at
    // /api/user/chat for backwards compatibility.  Use `/chat` by default to
    // match the new documentation, but the proxy configuration below will
    // ensure the path resolves correctly in development.
    const { data } = await httpClient.post<ChatApiResponse>('/chat', body)
    return data
  }
//   async newChat(userId?: string) {
//   const { data } = await httpClient.post('/chat/new', {
//     user_id: userId,
//   });

//   return data;
// }
async newChat() {
  const { data } = await httpClient.post('/chat/new')
  return data
}

// async getHistory() {
//   const { data } = await httpClient.get('/api/user/sessions/history')
//   return data
// }

async getHistory() {
  const { data } = await httpClient.get('/sessions/history')
  return data
}

async getSessionMessages(sessionId: string) {
  const { data } = await httpClient.get(`/sessions/${sessionId}/messages`)
  return data
}

async renameSession(sessionId: string, title: string) {
  const response = await httpClient.patch(
    `/sessions/${sessionId}/history`,
    { title }
  )
  return response.data
}
async reactToMessage(messageId: string, emoji: string) {
  const { data } = await httpClient.post('/chat/react', {
    message_id: messageId,
    emoji,
  })

 

  return data;
}
}
