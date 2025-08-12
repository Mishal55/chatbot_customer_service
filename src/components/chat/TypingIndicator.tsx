import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import aiAvatar from '@/assets/ai-avatar.jpg';

export const TypingIndicator = () => {
  return (
    <div className="flex gap-3 animate-fade-in">
      <Avatar className="w-10 h-10 avatar-enhanced ring-2 ring-primary/30">
        <AvatarImage src={aiAvatar} alt="AI Assistant" />
        <AvatarFallback className="bg-primary text-primary-foreground text-xs font-semibold">
          AI
        </AvatarFallback>
      </Avatar>
      
      <div className="chat-bubble-bot rounded-bl-md px-4 py-3 max-w-[70%]">
        <div className="flex items-center gap-1">
          <div className="flex gap-1">
            <div className="w-2 h-2 bg-muted-foreground/60 rounded-full animate-typing" style={{ animationDelay: '0ms' }} />
            <div className="w-2 h-2 bg-muted-foreground/60 rounded-full animate-typing" style={{ animationDelay: '300ms' }} />
            <div className="w-2 h-2 bg-muted-foreground/60 rounded-full animate-typing" style={{ animationDelay: '600ms' }} />
          </div>
          <span className="text-xs text-muted-foreground ml-2">AI is typing...</span>
        </div>
      </div>
    </div>
  );
};