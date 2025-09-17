import type { Message } from "@shared/schema";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";
  const timestamp = new Date(message.timestamp).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit'
  });

  if (isUser) {
    return (
      <div className="flex justify-end mb-4 message-fade-in" data-testid={`message-user-${message.id}`}>
        <div className="max-w-xs sm:max-w-md lg:max-w-lg">
          <div className="bg-primary text-primary-foreground rounded-2xl rounded-br-md px-4 py-3">
            <p className="text-sm whitespace-pre-wrap" data-testid="message-content">
              {message.content}
            </p>
          </div>
          <div className="flex justify-end mt-1">
            <span className="text-xs text-muted-foreground" data-testid="message-timestamp">
              {timestamp}
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-start mb-4 message-fade-in" data-testid={`message-assistant-${message.id}`}>
      <div className="flex items-start space-x-3 max-w-xs sm:max-w-md lg:max-w-lg">
        <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
          <svg className="w-4 h-4 text-secondary-foreground" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
          </svg>
        </div>
        <div className="flex-1">
          <div className="bg-card border border-border rounded-2xl rounded-bl-md px-4 py-3 shadow-sm">
            <div className="text-sm leading-relaxed prose prose-sm dark:prose-invert max-w-none overflow-x-auto break-words" data-testid="message-content">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {message.content}
              </ReactMarkdown>
            </div>
          </div>
          <div className="flex justify-start mt-1">
            <span className="text-xs text-muted-foreground" data-testid="message-timestamp">
              {timestamp}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
