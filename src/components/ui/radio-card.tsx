import * as React from "react";
import { cn } from "@/lib/utils";

interface RadioCardProps {
  selected: boolean;
  onSelect: () => void;
  title: string;
  description: string;
  disabled?: boolean;
}

export const RadioCard = React.forwardRef<HTMLButtonElement, RadioCardProps>(
  ({ selected, onSelect, title, description, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        onClick={onSelect}
        disabled={disabled}
        className={cn(
          "relative p-4 rounded-lg border-2 text-left transition-all duration-300",
          "focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background",
          selected
            ? "border-[hsl(var(--neural-green))] bg-neural glow-neural"
            : "border-border bg-background/50 hover:border-muted-foreground/50",
          "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:border-border"
        )}
        {...props}
      >
        {selected && (
          <div className="absolute top-2 right-2 w-3 h-3 rounded-full bg-[hsl(var(--neural-green))] shadow-[0_0_10px_hsl(var(--neural-green))]" />
        )}
        <h3
          className={cn(
            "font-semibold",
            selected ? "text-[hsl(var(--neural-green))]" : "text-foreground"
          )}
        >
          {title}
        </h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </button>
    );
  }
);
RadioCard.displayName = "RadioCard";