import { Button } from "@/components/ui/button";
import { Trash2, Download } from "lucide-react";

interface ChatHeaderProps {
  onClearChat: () => void;
  onExportChat: () => void;
  isClearing: boolean;
}

export function ChatHeader({ onClearChat, onExportChat, isClearing }: ChatHeaderProps) {
  return (
    <header className="bg-card border-b border-border px-4 py-4 sm:px-6" data-testid="chat-header">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
            <svg className="w-5 h-5 text-primary-foreground" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
          </div>
          <div>
            <h1 className="text-lg font-semibold text-foreground" data-testid="app-title">
              AI Chat Assistant
            </h1>
            <p className="text-sm text-muted-foreground" data-testid="app-subtitle">
              Powered by Gemini 2.0 Flash
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearChat}
            disabled={isClearing}
            className="p-2 text-muted-foreground hover:text-foreground transition-colors"
            data-testid="button-clear-chat"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={onExportChat}
            className="p-2 text-muted-foreground hover:text-foreground transition-colors"
            data-testid="button-export-chat"
          >
            <Download className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}
