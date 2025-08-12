import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { MoreVertical, Minimize2, X } from 'lucide-react';
import aiAvatar from '@/assets/ai-avatar.jpg';

export const ChatHeader = () => {
  return (
    <div className="glass-card border-b border-border/30 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Avatar className="w-12 h-12 avatar-enhanced ring-2 ring-primary/40">
              <AvatarImage src={aiAvatar} alt="AI Assistant" />
              <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
                AI
              </AvatarFallback>
            </Avatar>
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-background animate-pulse-glow" />
          </div>
          
          <div>
            <h2 className="font-semibold text-foreground"> Mishal AI Support</h2>
            <p className="text-xs text-muted-foreground">Online • Typically replies instantly</p>
          </div>
        </div>
        
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-lg hover:bg-secondary/50"
          >
            <MoreVertical className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-lg hover:bg-secondary/50"
          >
            <Minimize2 className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-lg hover:bg-destructive/50 hover:text-destructive-foreground"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};