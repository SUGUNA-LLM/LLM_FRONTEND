import type { ChatRepository, ChatRequest, ChatApiResponse } from '../domain/chat.types'

export class SendMessageUseCase {
  constructor(private readonly repo: ChatRepository) {}

  execute(req: ChatRequest): Promise<ChatApiResponse> {
    return this.repo.sendMessage(req)
  }
}
