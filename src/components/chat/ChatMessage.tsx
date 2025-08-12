import { Message } from './types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import aiAvatar from '@/assets/ai-avatar.jpg';
import userAvatar from '@/assets/user-avatar.jpg';

interface ChatMessageProps {
  message: Message;
  isLast?: boolean;
}

export const ChatMessage = ({ message, isLast }: ChatMessageProps) => {
  const formatTime = (timestamp: Date | string) => {
    const date = typeof timestamp === "string" ? new Date(timestamp) : timestamp;
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  };

  return (
    <div
      className={cn(
        "flex gap-3 group animate-fade-in",
        message.isUser ? "justify-end" : "justify-start"
      )}
    >
      {!message.isUser && (
        <Avatar className="w-10 h-10 avatar-enhanced ring-2 ring-primary/30">
          <AvatarImage src={aiAvatar} alt="AI Assistant" />
          <AvatarFallback className="bg-primary text-primary-foreground text-xs font-semibold">
            AI
          </AvatarFallback>
        </Avatar>
      )}
      
      <div className={cn(
        "flex flex-col max-w-[70%] gap-1",
        message.isUser ? "items-end" : "items-start"
      )}>
        <div
          className={cn(
            "px-4 py-3 rounded-2xl text-sm leading-relaxed",
            message.isUser
              ? "chat-bubble-user rounded-br-md"
              : "chat-bubble-bot rounded-bl-md"
          )}
        >
          {message.content}
        </div>
        
        <span className="text-xs text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
          {formatTime(message.timestamp)}
        </span>
      </div>
      
      {message.isUser && (
        <Avatar className="w-10 h-10 avatar-enhanced ring-2 ring-accent-pink/40">
          <AvatarImage src={userAvatar} alt="User" />
          <AvatarFallback className="bg-gradient-user text-secondary-foreground text-xs font-semibold">
            YOU
          </AvatarFallback>
        </Avatar>
      )}
    </div>
  );
};
