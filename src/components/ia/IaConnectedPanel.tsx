import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { ModelStatusCard } from "./ModelStatusCard";
import { getModelStatus, AiModel } from "@/lib/ai-integration/ModelManager";

interface IaConnectedPanelProps {
  isVisible: boolean;
}

export function IaConnectedPanel({ isVisible }: IaConnectedPanelProps) {
  const [models, setModels] = useState<AiModel[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isVisible) {
      loadModels();
      // [Askr/Correction] Intervalo de atualização aumentado para 30 segundos para evitar rate limiting (erro 429).
      const interval = setInterval(loadModels, 30000);
      return () => clearInterval(interval);
    }
  }, [isVisible]);

  const loadModels = async () => {
    setLoading(true);
    const data = await getModelStatus();
    setModels(data);
    setLoading(false);
  };

  const getOverallStatus = () => {
    const connectedCount = models.filter(m => m.status === 'connected').length;
    if (connectedCount === models.length) return { 
      text: 'Estável', 
      color: 'text-[hsl(var(--neural-green))]',
      bg: 'bg-[hsl(var(--neural-green))]/20',
      border: 'border-[hsl(var(--neural-green))]'
    };
    if (connectedCount > 0) return { 
      text: 'Intermitente', 
      color: 'text-yellow-500',
      bg: 'bg-yellow-500/20',
      border: 'border-yellow-500'
    };
    return { 
      text: 'Degradado', 
      color: 'text-destructive',
      bg: 'bg-destructive/20',
      border: 'border-destructive'
    };
  };

  const getFallbackModel = () => {
    return models.find(m => m.status !== 'connected');
  };

  const overallStatus = getOverallStatus();
  const fallbackModel = getFallbackModel();

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -30, filter: "blur(10px)" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative w-full min-h-screen overflow-hidden"
        >
          {/* 🌌 Animated Background Effect - igual ao MainTransmutador */}
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-20 left-10 w-96 h-96 bg-[hsl(var(--neural-green))] rounded-full blur-[120px] animate-pulse" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-[hsl(var(--symbiosis-purple))] rounded-full blur-[120px] animate-pulse delay-1000" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[hsl(var(--ai-blue))] rounded-full blur-[150px] opacity-20" />
          </div>

          {/* Conteúdo principal */}
          <div className="relative z-10 w-full max-w-6xl mx-auto px-4 py-12">
            {/* Cabeçalho */}
            <div className="text-center mb-12 space-y-2">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">
                IA Conectada
              </h2>
              <p className="text-muted-foreground text-lg">
                Gerenciamento consciente de múltiplos modelos simbióticos
              </p>
            </div>

            {/* Grid de modelos */}
            {loading ? (
              <div className="flex flex-col items-center justify-center py-20 gap-4">
                <div className="w-16 h-16 border-4 border-[hsl(var(--ai-blue))] border-t-transparent rounded-full animate-spin" />
                <p className="text-muted-foreground animate-pulse">Sincronizando modelos...</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                {models.map((model, index) => (
                  <ModelStatusCard key={model.name} model={model} index={index} />
                ))}
              </div>
            )}

            {/* Rodapé com status geral */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-card/50 backdrop-blur-xl rounded-xl p-6 border-2 border-border/50"
            >
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="text-sm text-muted-foreground uppercase tracking-wider">
                    Status Geral:
                  </span>
                  <div className={`px-4 py-2 rounded-lg border-2 ${overallStatus.border} ${overallStatus.bg} flex items-center gap-2`}>
                    <span className={`text-xs ${overallStatus.color}`}>●</span>
                    <span className={`font-bold ${overallStatus.color} uppercase tracking-wider`}>
                      {overallStatus.text}
                    </span>
                  </div>
                </div>

                {fallbackModel && (
                  <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[hsl(var(--symbiosis-purple))]/20 border-2 border-[hsl(var(--symbiosis-purple))]">
                    <span className="text-[hsl(var(--symbiosis-purple))]">🔄</span>
                    <span className="text-sm text-[hsl(var(--symbiosis-purple))] font-medium">
                      Fallback automático ativo para {fallbackModel.name}
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}