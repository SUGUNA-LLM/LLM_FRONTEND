import { useState } from "react"
import { useChatStore } from "./useChatStore"

export function ChatSidebar() {
  const { history, sessionId, selectSession, renameSession } = useChatStore()
  const [editingId, setEditingId] = useState<string | null>(null)
  const [newTitle, setNewTitle] = useState("")

  return (
    <div className="p-4 text-white">
      <h2 className="mb-4 text-sm font-semibold text-slate-400">
        Chat History
      </h2>

      {history.map((session: any) => {
        const isActive = sessionId === session.session_id
        const title =
          session.history?.title ||
          session.history?.first_question ||
          "New Chat"

        return (
          <div
            key={session.session_id}
            className={`group mb-2 rounded-lg px-3 py-2 cursor-pointer transition ${
              isActive
                ? "bg-electric-600/20 text-white"
                : "hover:bg-white/5 text-slate-400"
            }`}
          >
            {editingId === session.session_id ? (
              <input
                autoFocus
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                onBlur={() => {
                  renameSession(session.session_id, newTitle)
                  setEditingId(null)
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    renameSession(session.session_id, newTitle)
                    setEditingId(null)
                  }
                }}
                className="w-full bg-transparent outline-none text-white text-sm"
              />
            ) : (
            //   <div className="flex items-center justify-between">
            //     <span
            //       onClick={() => selectSession(session.session_id)}
            //       className="truncate text-sm"
            //     >
            //       {title}
            //     </span>

            //     <button
            //       onClick={() => {
            //         setEditingId(session.session_id)
            //         setNewTitle(title)
            //       }}
            //       className="opacity-0 group-hover:opacity-100 text-xs text-slate-500 hover:text-white transition"
            //     >
            //       ✎
            //     </button>
            //   </div>
            <div
  onClick={() => selectSession(session.session_id)}
  className="group flex items-center justify-between cursor-pointer px-3 py-2 rounded-md hover:bg-navy-800 transition"
>
  <span className="truncate text-sm">
    {title}
  </span>

  <button
    onClick={(e) => {
      e.stopPropagation() // VERY IMPORTANT
      setEditingId(session.session_id)
      setNewTitle(title)
    }}
    className="opacity-0 group-hover:opacity-100 text-xs text-slate-500 hover:text-white transition"
  >
    ✎
  </button>
</div>
            )}
          </div>
        )
      })}
    </div>
  )
}