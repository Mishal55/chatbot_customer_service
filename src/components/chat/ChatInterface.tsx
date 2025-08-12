import { useState, useRef, useEffect } from 'react';
import { sendMessageToOpenRouter, ChatMessage as APImessage } from '@/api/chatbot';
import { ChatMessage } from './ChatMessage';
import { ChatInput } from './ChatInput';
import { QuickActions } from './QuickActions';
import { TypingIndicator } from './TypingIndicator';
import { ChatHeader } from './ChatHeader';
import { Message } from './types';

const INITIAL_MESSAGES: Message[] = [
  {
    id: '1',
    content: "Hello! I'm your AI assistant. How can I help you today?",
    isUser: false,
    timestamp: new Date(),
  }
];

const QUICK_ACTIONS = [
  "Tell me about your services",
  "How can I get started?",
  "What are your pricing options?",
  "Schedule a demo"
];

export const ChatInterface = () => {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (content: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      content,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    try {
      // ✅ Convert to API format with correct types
      const apiMessages: APImessage[] = [
        ...messages.map(msg => ({
          role: msg.isUser ? "user" : "assistant",
          content: msg.content
        } as APImessage)),
        { role: "user", content } as APImessage
      ];

      const response = await sendMessageToOpenRouter(apiMessages);

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: response,
        isUser: false,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error("API error:", error);
      const errorMessage: Message = {
        id: (Date.now() + 2).toString(),
        content: "⚠️ Sorry, something went wrong while contacting the AI.",
        isUser: false,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleQuickAction = (action: string) => {
    handleSendMessage(action);
  };

  return (
    <div className="flex flex-col h-screen max-w-4xl mx-auto">
      <ChatHeader />
      
      <div className="flex-1 overflow-hidden flex flex-col">
        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
          {messages.map((message, index) => (
            <ChatMessage
              key={message.id}
              message={message}
              isLast={index === messages.length - 1}
            />
          ))}
          
          {isTyping && <TypingIndicator />}
          <div ref={messagesEndRef} />
        </div>

        {!isTyping && messages.length <= 2 && (
          <QuickActions
            actions={QUICK_ACTIONS}
            onActionClick={handleQuickAction}
          />
        )}

        <ChatInput
          onSendMessage={handleSendMessage}
          disabled={isTyping}
        />
      </div>
    </div>
  );
};
