import { useState } from "react";
import { MainTransmutador } from "@/components/transmutador/MainTransmutador";
import { NeuralStatusBar } from "@/components/neural/NeuralStatusBar";
import { IaConnectedPanel } from "@/components/ia/IaConnectedPanel";
import { SimbioseAtivaPanel } from "@/components/simbiose/SimbioseAtivaPanel";

type NeuralState = "neural" | "ai" | "symbiosis";

const Index = () => {
  const [activeState, setActiveState] = useState<NeuralState>("neural");

  return (
    <div className="min-h-screen bg-background">
      {/* [Theseu/Index] Barra de status neural sempre visível */}
      <NeuralStatusBar onStateChange={setActiveState} />
      
      {/* [Theseu/Index] Painéis condicionais baseados no estado */}
      {activeState === "neural" && <MainTransmutador />}
      {activeState === "ai" && <IaConnectedPanel isVisible={true} />}
      {activeState === "symbiosis" && <SimbioseAtivaPanel isVisible={true} />}
    </div>
  );
};

export default Index;
