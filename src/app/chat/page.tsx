import { EmptyState } from "@/components/async-state";

type ChatMessage = {
  speaker: "You" | "AI Assistant";
  content: string;
  time: string;
};

const suggestedPrompts = [
  "Summarize my pending tasks.",
  "Help me prepare for an upcoming meeting.",
  "Draft a professional office email.",
];

const messages: ChatMessage[] = [
  {
    speaker: "You",
    content: "I have a team meeting tomorrow. What should I prepare?",
    time: "9:14 AM",
  },
  {
    speaker: "AI Assistant",
    content:
      "Start with the agenda, recent project updates, and any decisions the team needs to make. A short checklist can help keep the meeting focused.",
    time: "9:15 AM",
  },
];

function MessageBubble({ message }: { message: ChatMessage }) {
  const isAssistant = message.speaker === "AI Assistant";

  return (
    <article
      aria-label={`${message.speaker} message`}
      className={`flex w-full flex-col ${
        isAssistant ? "items-start" : "items-end"
      }`}
    >
      <div
        className={`max-w-[88%] rounded-card p-4 sm:max-w-[75%] ${
          isAssistant
            ? "border border-border bg-background text-foreground"
            : "bg-primary text-white"
        }`}
      >
        <p
          className={`text-xs font-semibold ${
            isAssistant ? "text-primary" : "text-white/80"
          }`}
        >
          {message.speaker}
        </p>
        <p className="mt-2 text-sm leading-6">{message.content}</p>
      </div>
      <p className="mt-1 px-1 text-xs text-muted-foreground">{message.time}</p>
    </article>
  );
}

export default function ChatPage() {
  return (
    <div className="flex min-h-0 flex-1 flex-col bg-background">
      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-5 px-4 pb-36 pt-6 sm:gap-6 sm:px-6 sm:pb-40 sm:pt-8 lg:px-10">
        <header>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            AI Assistant
          </h1>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            Your intelligent workspace assistant.
          </p>
        </header>

        <section
          aria-label="Assistant welcome"
          className="rounded-card border border-border bg-surface p-4 shadow-sm sm:p-5"
        >
          <p className="font-medium text-foreground">
            Hello! How can I help you today?
          </p>
        </section>

        <section aria-labelledby="suggested-prompts-heading">
          <h2
            id="suggested-prompts-heading"
            className="mb-3 text-sm font-semibold text-foreground"
          >
            Suggested prompts
          </h2>
          <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {suggestedPrompts.map((prompt) => (
              <li
                key={prompt}
                className="rounded-control border border-border bg-surface px-4 py-3 text-sm leading-5 text-muted-foreground"
              >
                {prompt}
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="conversation-heading"
          className="flex min-h-80 flex-1 flex-col overflow-hidden rounded-card border border-border bg-surface shadow-sm"
        >
          <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-6">
            <h2
              id="conversation-heading"
              className="text-sm font-semibold text-foreground"
            >
              Conversation
            </h2>
            <p className="text-xs text-muted-foreground">Sample messages</p>
          </div>

          <div className="flex flex-1 flex-col gap-5 overflow-y-auto p-4 sm:p-6">
            {messages.length > 0 ? (
              messages.map((message) => (
                <MessageBubble
                  key={`${message.speaker}-${message.time}`}
                  message={message}
                />
              ))
            ) : (
              <EmptyState
                icon="chat"
                title="Start a conversation"
                description="Your messages with the AI Assistant will appear here."
                className="my-auto"
              />
            )}
          </div>
        </section>
      </div>

      <div
        role="group"
        aria-labelledby="message-composer-label"
        className="fixed inset-x-0 bottom-0 z-20 border-t border-border bg-surface px-4 py-3 shadow-sm sm:px-6 sm:py-4 md:left-60"
      >
        <p id="message-composer-label" className="sr-only">
          Message composer
        </p>
        <div className="mx-auto flex max-w-5xl items-end gap-3">
          <div className="min-w-0 flex-1">
            <label htmlFor="chat-message" className="sr-only">
              Message to AI Assistant
            </label>
            <textarea
              id="chat-message"
              rows={2}
              placeholder="Ask me anything about your work..."
              className="max-h-32 min-h-12 w-full resize-y rounded-control border border-border bg-surface px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <button
            type="button"
            disabled
            aria-label="Send message (preview only)"
            className="min-h-12 shrink-0 rounded-control bg-primary px-4 text-sm font-medium text-white opacity-60"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
