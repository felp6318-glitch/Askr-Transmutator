import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

interface NeuralIndicatorProps {
  status: "neural" | "ai" | "symbiosis";
  active: boolean;
  onClick: () => void;
  label: string;
  tooltip: string;
  icon: React.ReactNode;
}

export function NeuralIndicator({
  status,
  active,
  onClick,
  label,
  tooltip,
  icon,
}: NeuralIndicatorProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          onClick={onClick}
          className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-full border-2 transition-all duration-300",
            "hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background",
            active && status === "neural" && "border-[hsl(var(--neural-green))] bg-neural neural-active text-[hsl(var(--neural-green))]",
            active && status === "ai" && "border-[hsl(var(--ai-blue))] bg-ai ai-stream text-[hsl(var(--ai-blue))]",
            active && status === "symbiosis" && "border-[hsl(var(--symbiosis-purple))] bg-symbiosis symbiosis-glow text-[hsl(var(--symbiosis-purple))]",
            !active && "border-border bg-card/50 text-muted-foreground hover:border-muted-foreground/50"
          )}
        >
          {icon}
          <span className="text-sm font-medium">{label}</span>
        </button>
      </TooltipTrigger>
      <TooltipContent>
        <p>{tooltip}</p>
      </TooltipContent>
    </Tooltip>
  );
}
