import React from "react";
import { INSTRUCTION_LIST_AI } from "../data/instructionList";

export type Message = { role: "user" | "assistant"; content: string };

type ChatbotProps = {
  messages: Message[];
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
  msgAttempt: number;
  setMsgAttempt: React.Dispatch<React.SetStateAction<number>>;
  isLoading: boolean;
  setIsLoading: React.Dispatch<React.SetStateAction<boolean>>;
};

const Chatbot = ({
  messages,
  setMessages,
  msgAttempt,
  setMsgAttempt,
  isLoading,
  setIsLoading,
}: ChatbotProps) => {
  const [input, setInput] = React.useState("");

  async function onClickSend() {
    if (!input || msgAttempt === 0 || isLoading) return;

    // Build the user message and append to history
    const userMessage: Message = { role: "user", content: input };
    const updatedMessages = [...messages, userMessage];

    setMessages(updatedMessages);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply },
      ]);
      setMsgAttempt((prev) => prev - 1);
    } catch {
      // silently handle — user sees no reply if something goes wrong
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div
      className="w-full border-2 border-gray-700 rounded-lg bg-gray-900"
      style={{ display: "flex", flexDirection: "column", height: "min(500px, 80vh)" }}
    >
      {/* Header */}
      <div className="px-3 py-2 md:px-4 md:py-3" style={{ borderBottom: "1px solid #21262D" }}>
        <h2 className="text-sm md:text-base font-bold text-blue-400">FinTrack AI</h2>
        <p className="text-[11px] md:text-[13px] md:mb-3" style={{ color: "#8B949E", margin: 0 }}>
          Hey! I&apos;ve analyzed your financial data. You have {msgAttempt} questions remaining.
        </p>
      </div>

      {/* Message list */}
      <div
        className="scrollbar-hide"
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "10px 12px",
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        {/* Greeting as assistant bubble */}
        {messages.length === 0 && (
          <div className="flex flex-col items-start gap-2">
            <div className="bg-[#161B22] border border-[#30363D] text-[#E6EDF3] text-[11px] md:text-[13px] leading-relaxed px-3 py-2 rounded-2xl rounded-tl-sm max-w-[80%]">
              Try asking me things like:
            </div>
            <div className="flex flex-col gap-1 md:gap-2">
              {INSTRUCTION_LIST_AI.map((inst, i) => (
                <button
                  key={i}
                  onClick={() => setInput(inst)}
                  className="text-left text-[11px] md:text-[13px] text-blue-400 border border-blue-400/40 bg-blue-400/10 hover:bg-blue-400/20 rounded-lg md:rounded-xl px-3 py-1.5 md:py-2 transition-colors cursor-pointer"
                >
                  {inst}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
            }}
          >
            <div
              className="text-[11px] md:text-[13px]"
              style={{
                maxWidth: "80%",
                padding: "7px 11px",
                borderRadius:
                  msg.role === "user"
                    ? "14px 14px 4px 14px"
                    : "14px 14px 14px 4px",
                background: msg.role === "user" ? "#1D4ED8" : "#161B22",
                border: msg.role === "assistant" ? "1px solid #30363D" : "none",
                color: "#E6EDF3",
                lineHeight: 1.5,
              }}
            >
              {msg.content}
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div
        className="px-3 py-2 md:px-4 md:py-3"
        style={{ borderTop: "1px solid #21262D", display: "flex", gap: 6 }}
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask me about your finances..."
          className="text-[11px] md:text-[13px]"
          style={{
            flex: 1,
            background: "#161B22",
            border: "1px solid #30363D",
            borderRadius: 8,
            padding: "7px 10px",
            color: "#E6EDF3",
            outline: "none",
          }}
        />
        <button
          onClick={onClickSend}
          disabled={msgAttempt === 0}
          className="text-[11px] md:text-[13px] px-3 py-1.5 md:px-4 md:py-2"
          style={{
            background: msgAttempt === 0 ? "#21262D" : "#1D4ED8",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            fontWeight: 600,
            cursor: msgAttempt === 0 ? "not-allowed" : "pointer",
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default Chatbot;
