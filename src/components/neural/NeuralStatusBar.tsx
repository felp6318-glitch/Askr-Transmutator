import { useState, useEffect } from "react";
import { Brain, Sparkles, Zap } from "lucide-react";
import { NeuralIndicator } from "./NeuralIndicator";

type NeuralState = "neural" | "ai" | "symbiosis";

interface NeuralStatusBarProps {
  onStateChange?: (state: NeuralState) => void;
}

export function NeuralStatusBar({ onStateChange }: NeuralStatusBarProps) {
  const [activeState, setActiveState] = useState<NeuralState>("neural");

  // [Theseu/NeuralStatusBar] Persist state to localStorage
  useEffect(() => {
    const saved = localStorage.getItem("theseu-neural-state") as NeuralState;
    if (saved) setActiveState(saved);
  }, []);

  const handleStateChange = (state: NeuralState) => {
    setActiveState(state);
    localStorage.setItem("theseu-neural-state", state);
    onStateChange?.(state);
  };

  return (
    <div className="flex flex-wrap items-center justify-center gap-3 p-4">
      <NeuralIndicator
        status="neural"
        active={activeState === "neural"}
        onClick={() => handleStateChange("neural")}
        label="Neural Ativo"
        tooltip="Sistema monitora inputs em tempo real"
        icon={<Brain className="w-4 h-4" />}
      />
      <NeuralIndicator
        status="ai"
        active={activeState === "ai"}
        onClick={() => handleStateChange("ai")}
        label="IA Conectada"
        tooltip="Conexão ativa com múltiplos modelos de IA"
        icon={<Zap className="w-4 h-4" />}
      />
      <NeuralIndicator
        status="symbiosis"
        active={activeState === "symbiosis"}
        onClick={() => handleStateChange("symbiosis")}
        label="Simbiose Ativa"
        tooltip="IA adaptando-se ao seu estilo"
        icon={<Sparkles className="w-4 h-4" />}
      />
    </div>
  );
}
