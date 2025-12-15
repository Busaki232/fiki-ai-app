"use client"

import { useState } from "react"

export default function Home() {
  const [message, setMessage] = useState("")
  const [reply, setReply] = useState("")
  const [loading, setLoading] = useState(false)

  const clearChat = () => {
    setMessage("")
    setReply("")
  }

  const sendMessage = async () => {
    if (!message.trim()) return

    setLoading(true)
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      })

      const data = await res.json()
      setReply(data.reply || "No reply from Synaptica.")
      setMessage("")
    } catch (err) {
      setReply("There was an error talking to Synaptica.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-900 text-slate-50 px-4">
      <div className="w-full max-w-xl bg-slate-950/80 border border-slate-700 rounded-2xl p-6 space-y-4">
        <h1 className="text-2xl font-bold">Synaptica AI</h1>

        <p className="text-sm text-slate-400">
          Ask Synaptica AI anything and get an instant answer.
        </p>

        <textarea
          className="w-full rounded-md bg-slate-900 border border-slate-700 px-3 py-2 text-sm"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your question here..."
        />

        <div className="flex gap-2 mt-2">
          <button
            onClick={sendMessage}
            disabled={loading}
            className="px-4 py-2 rounded-md text-sm font-medium bg-emerald-500 text-slate-950 disabled:opacity-50"
          >
            {loading ? "Thinking..." : "Send"}
          </button>

          <button
            onClick={clearChat}
            disabled={!message && !reply}
            className="px-4 py-2 rounded-md text-sm font-medium border border-slate-600 disabled:opacity-50"
          >
            Clear
          </button>
        </div>

        {reply && (
          <div className="mt-4 p-3 rounded-md bg-slate-800 text-sm whitespace-pre-wrap">
            {reply}
          </div>
        )}
      </div>
    </main>
  )
}