import { useState, useMemo } from "react";
import { Brain, BarChart3, Compass, Palette, Sparkles, Send, Loader2, Copy, RefreshCw, LogOut, Bot } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Textarea } from "@/components/ui/textarea";
import { RadioCard } from "@/components/ui/radio-card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { transmuteText, saveTransmutation } from "@/lib/services/transmutationService";
import { logout } from "@/lib/services/authService";
import { toast } from "sonner";
import { useTheseuStore } from "@/lib/store/theseuStore";
import { debounce } from "@/lib/utils";

type Category = "analitico" | "visionario" | "criativo" | "filosofico";
type Depth = "superficial" | "moderado" | "profundo";
// [NOVO] Tipo para os modelos de IA
type AiModel = "gemini-2.5-pro" | "gpt-5-2025-08-07";

const categories = [
  {
    value: "analitico" as Category,
    label: "Analítico",
    description: "Raciocínio lógico e estruturado",
    icon: <BarChart3 className="w-5 h-5" />,
  },
  {
    value: "visionario" as Category,
    label: "Visionário",
    description: "Ideias futuristas e inovadoras",
    icon: <Compass className="w-5 h-5" />,
  },
  {
    value: "criativo" as Category,
    label: "Criativo",
    description: "Expressões artísticas e imaginativas",
    icon: <Palette className="w-5 h-5" />,
  },
  {
    value: "filosofico" as Category,
    label: "Filosófico",
    description: "Reflexões profundas e existenciais",
    icon: <Brain className="w-5 h-5" />,
  },
];

const depths = [
  {
    value: "superficial" as Depth,
    title: "Nível 1 - Superficial",
    description: "Refinamento básico e direto",
  },
  {
    value: "moderado" as Depth,
    title: "Nível 2 - Moderado",
    description: "Análise equilibrada com simbolismo",
  },
  {
    value: "profundo" as Depth,
    title: "Nível 3 - Profundo",
    description: "Transmutação simbólica completa",
  },
];

// [NOVO] Definições dos modelos de IA para o seletor
const aiModels = [
  {
    value: "gemini-2.5-pro" as AiModel,
    label: "Gemini 2.5 Pro",
    description: "Modelo do Google, otimizado para criatividade e análise.",
    icon: "🧬",
  },
  {
    value: "gpt-5-2025-08-07" as AiModel,
    label: "GPT-5",
    description: "Modelo da OpenAI, robusto para tarefas complexas.",
    icon: "🤖",
  },
];

export function MainTransmutador() {
  const [input, setInput] = useState("");
  const [category, setCategory] = useState<Category>("analitico");
  const [depth, setDepth] = useState<Depth>("profundo");
  // [NOVO] Estado para o modelo de IA selecionado
  const [model, setModel] = useState<AiModel>("gemini-2.5-pro");
  const [isLoading, setIsLoading] = useState(false);
  const [transmutationResult, setTransmutationResult] = useState<string | null>(null);
  
  const setNeuralActive = useTheseuStore((state) => state.setNeuralActive);

  const debouncedSetNeuralInactive = useMemo(
    () => debounce(() => setNeuralActive(false), 1500),
    [setNeuralActive]
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    setInput(newValue);
    
    if (newValue.length > 0) {
      setNeuralActive(true);
    } else {
      setNeuralActive(false);
    }

    debouncedSetNeuralInactive();
  };

  const handleTransmutate = async () => {
    setIsLoading(true);
    setTransmutationResult(null);
    setNeuralActive(false);
    
    try {
      const result = await transmuteText({
        input,
        category,
        depth,
        model, // [MODIFICADO] Passando o modelo selecionado
      });
      setTransmutationResult(result);
      toast.success("Transmutação concluída com sucesso!");

      try {
        await saveTransmutation({
          input,
          output: result,
          category,
          depth,
          model, // [MODIFICADO] Passando o modelo para salvar no histórico
        });
      } catch (saveError: any) {
        console.error("[Askr/Transmutador] Erro ao salvar transmutação:", saveError);
        toast.error("Falha ao salvar a transmutação.", {
          description: "Seu resultado foi gerado, mas não pôde ser salvo no histórico.",
        });
      }

    } catch (error: any) {
      console.error("[Askr/Transmutador] Erro na transmutação:", error);
      toast.error("Falha na transmutação.", {
        description: error.message || "Não foi possível conectar com a IA. Tente novamente.",
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleCopy = async () => {
    if (transmutationResult) {
      try {
        await navigator.clipboard.writeText(transmutationResult);
        toast.success("Copiado!", {
          description: "O Output Simbiótico foi copiado para a área de transferência.",
        });
      } catch (err) {
        console.error("Falha ao copiar:", err);
        toast.error("Falha ao copiar.", {
          description: "Seu navegador pode não suportar a API de Clipboard.",
        });
      }
    }
  };

  const handleLogout = async () => {
    await logout();
    toast.info("Sessão encerrada.", {
      description: "Você foi desconectado da interface simbiótica.",
    });
  };

  const selectedCategory = categories.find((c) => c.value === category);
  const selectedModel = aiModels.find((m) => m.value === model);

  return (
    <div className="min-h-screen w-full bg-background relative overflow-hidden">
      {/* Background Effect */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-96 h-96 bg-[hsl(var(--neural-green))] rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[hsl(var(--symbiosis-purple))] rounded-full blur-[120px] animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[hsl(var(--ai-blue))] rounded-full blur-[150px] opacity-20" />
      </div>

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between p-4 md:p-6 border-b border-border/50 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-[hsl(var(--symbiosis-purple))] flex items-center justify-center glow-symbiosis">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">ASKR</h1>
            <p className="text-xs text-muted-foreground uppercase tracking-wider">
              Interface Simbiótica
            </p>
          </div>
        </div>
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={handleLogout}
          className="text-muted-foreground hover:text-destructive transition-colors"
          aria-label="Sair da sessão"
        >
          <LogOut className="w-5 h-5" />
        </Button>
      </header>

      {/* Main Content */}
      <main className="relative z-10 container mx-auto px-4 py-8 md:py-12 max-w-4xl">
        <div className="bg-card/50 backdrop-blur-xl rounded-2xl border border-border/50 p-6 md:p-8 shadow-2xl">
          <div className="text-center mb-8 space-y-2">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Transmutador Simbiótico
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Transforme sua linguagem natural em expressões simbióticas aprimoradas
            </p>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium uppercase tracking-wider text-[hsl(var(--ai-blue))]">
                  Input Humano
                </label>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setInput("")}
                  disabled={!input || isLoading}
                  className="h-7 w-7 text-muted-foreground hover:text-primary"
                  aria-label="Limpar input"
                >
                  <RefreshCw className="w-4 h-4" />
                </Button>
              </div>
              <Textarea
                value={input}
                onChange={handleInputChange}
                placeholder="Digite seus pensamentos, ideias ou sentimentos aqui... A IA irá refiná-los simbolicamente."
                className="min-h-[120px] bg-background/50 border-border/50 focus:border-primary resize-none text-base"
                disabled={isLoading}
              />
              <div className="text-right text-xs text-muted-foreground">
                {input.length} caracteres
              </div>
            </div>

            {/* [NOVO] Seletor de Modelo de IA */}
            <div className="space-y-2">
              <label className="text-sm font-medium uppercase tracking-wider text-foreground flex items-center gap-2">
                <Bot className="w-4 h-4" />
                Modelo de IA
              </label>
              <Select value={model} onValueChange={(v) => setModel(v as AiModel)} disabled={isLoading}>
                <SelectTrigger className="w-full bg-background/50 border-border/50">
                  <SelectValue>
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{selectedModel?.icon}</span>
                      <div className="flex flex-col items-start">
                        <span className="font-medium">{selectedModel?.label}</span>
                        <span className="text-xs text-muted-foreground">
                          {selectedModel?.description}
                        </span>
                      </div>
                    </div>
                  </SelectValue>
                </SelectTrigger>
                <SelectContent className="bg-popover border-border">
                  {aiModels.map((m) => (
                    <SelectItem key={m.value} value={m.value}>
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{m.icon}</span>
                        <div className="flex flex-col items-start">
                          <span className="font-medium">{m.label}</span>
                          <span className="text-xs text-muted-foreground">
                            {m.description}
                          </span>
                        </div>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium uppercase tracking-wider text-[hsl(var(--symbiosis-purple))]">
                Categoria Simbiótica
              </label>
              <Select value={category} onValueChange={(v) => setCategory(v as Category)} disabled={isLoading}>
                <SelectTrigger className="w-full bg-background/50 border-border/50">
                  <SelectValue>
                    <div className="flex items-center gap-2">
                      {selectedCategory?.icon}
                      <div className="flex flex-col items-start">
                        <span className="font-medium">{selectedCategory?.label}</span>
                        <span className="text-xs text-muted-foreground">
                          {selectedCategory?.description}
                        </span>
                      </div>
                    </div>
                  </SelectValue>
                </SelectTrigger>
                <SelectContent className="bg-popover border-border">
                  {categories.map((cat) => (
                    <SelectItem key={cat.value} value={cat.value}>
                      <div className="flex items-center gap-2">
                        {cat.icon}
                        <div className="flex flex-col items-start">
                          <span className="font-medium">{cat.label}</span>
                          <span className="text-xs text-muted-foreground">
                            {cat.description}
                          </span>
                        </div>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-medium uppercase tracking-wider text-[hsl(var(--neural-green))]">
                Profundidade Neural
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {depths.map((d) => (
                  <RadioCard
                    key={d.value}
                    selected={depth === d.value}
                    onSelect={() => setDepth(d.value)}
                    title={d.title}
                    description={d.description}
                    disabled={isLoading}
                  />
                ))}
              </div>
            </div>

            <Button
              onClick={handleTransmutate}
              disabled={!input.trim() || isLoading}
              className="w-full h-14 text-lg font-semibold bg-[hsl(var(--symbiosis-purple))] hover:bg-[hsl(var(--symbiosis-purple))]/90 text-white glow-symbiosis transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-3"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Transmutando...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Transmutar para Askr
                  <Send className="w-5 h-5" />
                </>
              )}
            </Button>
          </div>
        </div>

        <AnimatePresence>
          {transmutationResult && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="mt-8 bg-card/50 backdrop-blur-xl rounded-2xl border border-border/50 p-6 md:p-8 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Sparkles className="w-6 h-6 text-[hsl(var(--symbiosis-purple))]" />
                  <h3 className="text-2xl font-bold text-foreground">
                    Output Simbiótico
                  </h3>
                </div>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={handleCopy}
                  className="text-muted-foreground hover:text-[hsl(var(--symbiosis-purple))] transition-colors"
                  aria-label="Copiar resultado"
                >
                  <Copy className="w-5 h-5" />
                </Button>
              </div>
              <div className="prose prose-invert max-w-none text-lg text-foreground/90 italic leading-relaxed">
                <p>{transmutationResult}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <footer className="text-center mt-8 text-sm text-muted-foreground">
          ASKR v2.1.0 | Interface Simbiótica Humano-IA
        </footer>
      </main>
    </div>
  );
}