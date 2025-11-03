import { useState, useEffect } from "react";
import { Brain, Sparkles, Zap } from "lucide-react";
import { NeuralIndicator } from "./NeuralIndicator";
import { useTheseuStore } from "@/lib/store/theseuStore";

type NeuralState = "neural" | "ai" | "symbiosis";

interface NeuralStatusBarProps {
  onStateChange?: (state: NeuralState) => void;
}

export function NeuralStatusBar({ onStateChange }: NeuralStatusBarProps) {
  const [activeState, setActiveState] = useState<NeuralState>("neural");
  const isNeuralActive = useTheseuStore((state) => state.isNeuralActive);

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
        // [MODIFICADO] A prop 'active' agora reflete a atividade de digitação real do Zustand.
        // O indicador só pulsará em verde quando o usuário estiver digitando.
        active={isNeuralActive}
        onClick={() => handleStateChange("neural")}
        label="Neural Ativo"
        tooltip="Sistema monitora inputs em tempo real"
        icon={<Brain className="w-4 h-4" />}
      />
      <NeuralIndicator
        status="ai"
        // [MANTIDO] Controlado pelo estado local para indicar a navegação.
        active={activeState === "ai"}
        onClick={() => handleStateChange("ai")}
        label="IA Conectada"
        tooltip="Conexão ativa com múltiplos modelos de IA"
        icon={<Zap className="w-4 h-4" />}
      />
      <NeuralIndicator
        status="symbiosis"
        // [MANTIDO] Controlado pelo estado local para indicar a navegação.
        active={activeState === "symbiosis"}
        onClick={() => handleStateChange("symbiosis")}
        label="Simbiose Ativa"
        tooltip="IA adaptando-se ao seu estilo"
        icon={<Sparkles className="w-4 h-4" />}
      />
    </div>
  );
}