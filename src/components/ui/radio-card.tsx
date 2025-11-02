import * as React from "react";
import { cn } from "@/lib/utils";

interface RadioCardProps extends React.HTMLAttributes<HTMLDivElement> {
  selected?: boolean;
  onSelect?: () => void;
  title: string;
  description: string;
}

export function RadioCard({
  selected = false,
  onSelect,
  title,
  description,
  className,
  ...props
}: RadioCardProps) {
  return (
    <div
      onClick={onSelect}
      className={cn(
        "relative cursor-pointer rounded-lg border-2 p-4 transition-all duration-300",
        "hover:border-primary/50 hover:scale-[1.02]",
        selected
          ? "border-[hsl(var(--neural-green))] bg-neural glow-neural"
          : "border-border bg-card hover:bg-card/80",
        className
      )}
      {...props}
    >
      <div className="flex flex-col gap-1">
        <h3
          className={cn(
            "font-semibold text-base",
            selected ? "text-[hsl(var(--neural-green))]" : "text-foreground"
          )}
        >
          {title}
        </h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      {selected && (
        <div className="absolute top-2 right-2 w-3 h-3 rounded-full bg-[hsl(var(--neural-green))] neural-active" />
      )}
    </div>
  );
}
