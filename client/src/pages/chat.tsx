import { useState, useEffect } from "react";
import { ChatHeader } from "@/components/chat/chat-header";
import { ChatMessages } from "@/components/chat/chat-messages";
import { ChatInput } from "@/components/chat/chat-input";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Message } from "@shared/schema";

interface ChatResponse {
  userMessage: Message;
  assistantMessage: Message;
  sessionId: string;
}

interface ChatHistoryResponse {
  messages: Message[];
}

export default function Chat() {
  const [sessionId, setSessionId] = useState<string>(() => {
    // Generate a new session ID or get from localStorage
    const stored = localStorage.getItem("chatSessionId");
    if (stored) return stored;
    const newId = crypto.randomUUID();
    localStorage.setItem("chatSessionId", newId);
    return newId;
  });

  const queryClient = useQueryClient();
  const { toast } = useToast();

  // Get chat history
  const { data: chatHistory, isLoading } = useQuery<ChatHistoryResponse>({
    queryKey: ["/api/chat", sessionId],
    enabled: !!sessionId,
  });

  const messages: Message[] = chatHistory?.messages || [];

  // Send message mutation
  const sendMessageMutation = useMutation({
    mutationFn: async (message: string) => {
      const response = await apiRequest("POST", "/api/chat", {
        message,
        sessionId,
      });
      return response.json() as Promise<ChatResponse>;
    },
    onSuccess: (data) => {
      // Update the session ID if it's new
      if (data.sessionId !== sessionId) {
        setSessionId(data.sessionId);
        localStorage.setItem("chatSessionId", data.sessionId);
      }
      
      // Invalidate and refetch chat history
      queryClient.invalidateQueries({ queryKey: ["/api/chat", data.sessionId] });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to send message",
        variant: "destructive",
      });
    },
  });

  // Clear chat mutation
  const clearChatMutation = useMutation({
    mutationFn: async () => {
      await apiRequest("DELETE", `/api/chat/${sessionId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/chat", sessionId] });
      toast({
        title: "Chat cleared",
        description: "Your chat history has been cleared.",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to clear chat",
        variant: "destructive",
      });
    },
  });

  const handleSendMessage = (message: string) => {
    if (message.trim() && !sendMessageMutation.isPending) {
      sendMessageMutation.mutate(message);
    }
  };

  const handleClearChat = () => {
    clearChatMutation.mutate();
  };

  const handleExportChat = () => {
    if (messages.length === 0) {
      toast({
        title: "No messages to export",
        description: "Start a conversation first.",
      });
      return;
    }

    const chatData = messages.map(msg => ({
      role: msg.role,
      content: msg.content,
      timestamp: msg.timestamp,
    }));

    const blob = new Blob([JSON.stringify(chatData, null, 2)], {
      type: "application/json",
    });
    
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `chat-export-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast({
      title: "Chat exported",
      description: "Your chat history has been downloaded.",
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background" data-testid="chat-application">
      <ChatHeader 
        onClearChat={handleClearChat}
        onExportChat={handleExportChat}
        isClearing={clearChatMutation.isPending}
      />
      <ChatMessages 
        messages={messages}
        isLoading={isLoading}
        isTyping={sendMessageMutation.isPending}
      />
      <ChatInput 
        onSendMessage={handleSendMessage}
        isDisabled={sendMessageMutation.isPending}
      />
    </div>
  );
}
