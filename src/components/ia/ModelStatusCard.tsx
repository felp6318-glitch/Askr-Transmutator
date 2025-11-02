import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { AiModel } from "@/lib/ai-integration/ModelManager";

interface ModelStatusCardProps {
  model: AiModel;
  index: number;
}

export function ModelStatusCard({ model, index }: ModelStatusCardProps) {
  // [Theseu/ModelStatusCard] Cores e estilos simbióticos
  const getStatusStyle = () => {
    switch (model.status) {
      case 'connected': 
        return {
          bg: 'bg-card/50',
          border: 'border-[hsl(var(--neural-green))]',
          glow: 'neural-active',
          textColor: 'text-[hsl(var(--neural-green))]',
          statusText: 'Conectado',
          statusIcon: '●'
        };
      case 'degraded': 
        return {
          bg: 'bg-card/50',
          border: 'border-yellow-500',
          glow: '',
          textColor: 'text-yellow-500',
          statusText: 'Latência Alta',
          statusIcon: '●'
        };
      case 'offline': 
        return {
          bg: 'bg-card/30',
          border: 'border-destructive',
          glow: '',
          textColor: 'text-destructive',
          statusText: 'Offline',
          statusIcon: '●'
        };
    }
  };

  const style = getStatusStyle();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: index * 0.15, duration: 0.5, ease: "easeOut" }}
      className={`relative p-6 rounded-xl border-2 ${style.border} ${style.bg} backdrop-blur-xl transition-all duration-300 hover:scale-[1.02] ${style.glow} overflow-hidden group`}
    >
      {/* [Theseu/ModelStatusCard] Fundo animado interno */}
      {model.status === 'connected' && (
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[hsl(var(--neural-green))] rounded-full blur-[60px] animate-pulse" />
        </div>
      )}

      <div className="relative z-10 space-y-4">
        {/* Header: Ícone + Nome + Status */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <span className="text-4xl filter drop-shadow-lg">{model.icon}</span>
            <div>
              <h3 className="text-xl font-bold text-foreground">{model.name}</h3>
              <div className={`flex items-center gap-1.5 text-sm ${style.textColor} mt-1`}>
                <span className="text-xs">{style.statusIcon}</span>
                <span className="uppercase tracking-wider font-medium">{style.statusText}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sinal Perdido ou Latência */}
        {model.status === 'offline' ? (
          <div className="text-center py-4">
            <p className="text-sm text-muted-foreground uppercase tracking-wider">Sinal Perdido</p>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="flex items-baseline justify-center gap-1">
              <span className="text-5xl font-mono font-bold text-foreground tabular-nums">
                {model.latencyMs}
              </span>
              <span className="text-sm text-muted-foreground">ms</span>
            </div>
            <p className="text-center text-xs text-muted-foreground uppercase tracking-wider">
              Latência
            </p>
          </div>
        )}

        {/* Botão de Ação */}
        <Button 
          variant="outline" 
          className="w-full bg-background/50 hover:bg-background/80 border-border/50 transition-all duration-300"
          disabled={model.status === 'offline'}
        >
          Forçar resposta deste modelo
        </Button>
      </div>
    </motion.div>
  );
}
