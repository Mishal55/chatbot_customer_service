import { Button } from '@/components/ui/button';

interface QuickActionsProps {
  actions: string[];
  onActionClick: (action: string) => void;
}

export const QuickActions = ({ actions, onActionClick }: QuickActionsProps) => {
  return (
    <div className="px-4 pb-4">
      <div className="flex flex-col gap-2">
        <p className="text-xs text-muted-foreground font-medium mb-2">
          Quick actions
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {actions.map((action, index) => (
            <Button
              key={index}
              variant="outline"
              onClick={() => onActionClick(action)}
              className="quick-action-btn justify-start text-left h-auto py-3 px-4 text-sm font-normal hover:text-primary-foreground transition-all duration-300"
            >
              {action}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};