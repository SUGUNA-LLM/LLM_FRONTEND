import { create } from 'zustand'
import { ChatApiRepository } from '../infrastructure/ChatApiRepository'
import { SendMessageUseCase } from '../application/SendMessageUseCase'
import type { ChatMessage } from '../domain/chat.types'


interface ChatState {
  messages: ChatMessage[]
  sessionId: string | null
  history: any[]
  isLoading: boolean
  error: string | null

  sendMessage: (
    query: string,
    isAuthenticated: boolean,
    
    language?: string
  ) => Promise<void>

  newChat: () => Promise<void>
  selectSession: (sessionId: string) => Promise<void>
renameSession: (sessionId: string, title: string) => Promise<void>

  reactToMessage: (messageId: string, emoji: string) => Promise<void>
  loadHistory: () => Promise<void>

  clearSession: () => void
  clearError: () => void
}

const repo = new ChatApiRepository()
const sendMsgUseCase = new SendMessageUseCase(repo)

let _counter = 0
const uid = () => `msg_${++_counter}_${Date.now()}`

export const useChatStore = create<ChatState>((set, get) => ({
  messages: [],
  sessionId: null,
  history: [],
  isLoading: false,
  error: null,

  // ==========================================
  // SEND MESSAGE
  // ==========================================
  sendMessage: async (query, isAuthenticated, language = 'english') => {
    const { sessionId } = get()

    const userMsg: ChatMessage = {
      id: uid(),
      role: 'user',
      content: query,
      timestamp: Date.now(),
    }

    set((s) => ({
      messages: [...s.messages, userMsg],
      isLoading: true,
      error: null,
    }))

    try {
      const result = await sendMsgUseCase.execute({
        query,
        session_id: sessionId,
        is_temporary: !isAuthenticated,
        language,
      })

      // const aiMsg: ChatMessage = {
      //   id: uid(),                            // UI id
      //   backendId: result.message_id,         // 🔥 DB chat_messages.id
      //   role: 'assistant',
      //   content: result.answer || result.reply || '',
      //   metadata: result.metadata,
      //   reaction: result.react ?? 'no_react',
      //   timestamp: Date.now(),
      // }

      const aiMsg: ChatMessage = {
  id: uid(),
  backendId: result.message_id,
  role: 'assistant',
  content: (result.answer || result.reply || '')
    .replace(/\*\*(.*?)\*\*/g, '$1'),
  metadata: result.metadata,
  reaction: result.react ?? 'no_react',
  timestamp: Date.now(),
}

      // set((s) => ({
      //   messages: [...s.messages, aiMsg],
      //   sessionId: result.session_id ?? s.sessionId,
      //   isLoading: false,
      // }))
      set((state) => {
  const updatedHistory = state.history.map((session: any) =>
    session.session_id === (result.session_id ?? state.sessionId) &&
    (!session.history?.title || session.history.title === "New Chat")
      ? {
          ...session,
          history: {
            ...session.history,
            title: query.slice(0, 60),
            first_question: query,
          },
        }
      : session
  )

  return {
    messages: [...state.messages, aiMsg],
    sessionId: result.session_id ?? state.sessionId,
    history: updatedHistory,
    isLoading: false,
  }
})
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Something went wrong'
      set({ error: msg, isLoading: false })
    }
  },

// renameSession: async (sessionId: string, title: string) => {
//   try {
//     await repo.renameSession(sessionId, title)

//     // Update locally instead of reloading full history
//     set((state) => ({
//       history: state.history.map((session: any) =>
//         session.session_id === sessionId
//           ? {
//               ...session,
//               history: {
//                 ...session.history,
//                 title: title.slice(0, 200),
//               },
//             }
//           : session
//       ),
//     }))
//   } catch (err) {
//     console.error("Rename failed:", err)
//   }
// },
renameSession: async (sessionId: string, title: string) => {
  try {
    await repo.renameSession(sessionId, title)

    set((state) => ({
      history: state.history.map((session: any) =>
        session.session_id === sessionId
          ? {
              ...session,
              title: title
                .replace(/\*\*(.*?)\*\*/g, '$1')
                .replace(/^"+|"+$/g, '')
                .trim()
                .slice(0, 200),
            }
          : session
      ),
    }))
  } catch (err) {
    console.error("Rename failed:", err)
  }
},
// ================================
// SELECT SESSION
// ================================
selectSession: async (sessionId: string) => {
  try {
    const data = await repo.getSessionMessages(sessionId)

    if (!data || data.length === 0) {
      set({ sessionId, messages: [] })
      return
    }

    // Sort by time ASC
    data.sort(
      (a: any, b: any) =>
        new Date(a.query_created_at).getTime() -
        new Date(b.query_created_at).getTime()
    )

    const formattedMessages: ChatMessage[] = []

    data.forEach((item: any) => {

      // USER MESSAGE
      formattedMessages.push({
        id: `user_${item.query_id}`,
        role: "user",
        content: item.query_text,
        timestamp: new Date(item.query_created_at).getTime(),
      })

      // ASSISTANT MESSAGE
      // formattedMessages.push({
      //   id: `assistant_${item.message_id}`,
      //   backendId: item.message_id,
      //   role: "assistant",
      //   content: item.response_text,
      //   reaction: item.react ?? "no_react",
      //   metadata: item.query_metadata ?? {},
      //   timestamp: new Date(item.response_created_at).getTime(),
      // })
      formattedMessages.push({
  id: `assistant_${item.message_id}`,
  backendId: item.message_id,
  role: "assistant",
  content: item.response_text?.replace(/\*\*(.*?)\*\*/g, '$1'),
  reaction: item.react,
  timestamp: new Date(item.response_created_at).getTime(),
})
    })

    set({
      sessionId,
      messages: formattedMessages,
    })

  } catch (err) {
    console.error("Failed to load session:", err)
  }
},

// ================================
// RENAME SESSION
// ================================
// renameSession: async (sessionId: string, title: string) => {
//   try {
//     await repo.renameSession(sessionId, title)
//     await get().loadHistory()
//   } catch (err) {
//     console.error('Rename failed:', err)
//   }
// },
  // ==========================================
  // NEW CHAT
  // ==========================================


  // newChat: async () => {
  //   try {
  //     const data = await repo.newChat()

  //     set({
  //       messages: [],
  //       sessionId: data?.session_id ?? null,
  //       error: null,
  //     })
  //   } catch (err) {
  //     console.error('New chat error:', err)

  //     set({
  //       messages: [],
  //       sessionId: null,
  //     })
  //   }
  // },

// ==========================================
// NEW CHAT
// ==========================================
newChat: async () => {
  try {
    const data = await repo.newChat()

    set({
      messages: [],
      sessionId: data?.session_id ?? null,
      error: null,
    })

    // Refresh sidebar
    await get().loadHistory()

  } catch (err) {
    console.error("New chat error:", err)

    // Still clear UI
    set({
      messages: [],
      sessionId: null,
    })
  }
},

  // ==========================================
  // LOAD HISTORY
  // ==========================================
 loadHistory: async () => {
  try {
    const data = await repo.getHistory()

    const fixedData = (data ?? []).map((item: any) => ({
      ...item,
      session_id: item.session_id || item.session_sid
    }))

    set({ history: fixedData })
  } catch (err) {
    console.error('Failed to load history:', err)
  }
},

  // ==========================================
  // REACTION (FIXED)
  // ==========================================
  reactToMessage: async (messageId: string, emoji: string) => {
    const message = get().messages.find((m) => m.id === messageId)

    if (!message?.backendId) {
      console.warn('Backend message ID missing')
      return
    }

    try {
      const data = await repo.reactToMessage(message.backendId, emoji)

      set((state) => ({
        messages: state.messages.map((m) =>
          m.id === messageId
            ? { ...m, reaction: data.react }
            : m
        ),
      }))
    } catch (err) {
      console.error('Reaction failed:', err)
    }
  },

  

  // ==========================================
  // CLEAR SESSION
  // ==========================================
  clearSession: () =>
    set({
      messages: [],
      sessionId: null,
    }),

  clearError: () => set({ error: null }),
}))