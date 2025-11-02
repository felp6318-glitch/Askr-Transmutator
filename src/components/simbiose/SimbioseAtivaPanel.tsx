import { motion, AnimatePresence } from "framer-motion";
import { Brain, Sparkles, TrendingUp, History, Heart, RefreshCw, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface SimbioseAtivaPanelProps {
  isVisible: boolean;
}

export function SimbioseAtivaPanel({ isVisible }: SimbioseAtivaPanelProps) {
  // [Theseu/SimbioseAtivaPanel] Dados mockados para demonstração visual
  const aprendizados = [
    { id: 1, texto: "Tendência à linguagem analítica", icone: "🧠" },
    { id: 2, texto: "Busca por clareza existencial", icone: "🔍" },
    { id: 3, texto: "Preferência por nível profundo", icone: "🌊" },
  ];

  const recomendacoes = [
    { id: 1, texto: "Experimente transmutar uma memória", tipo: "criativa" },
    { id: 2, texto: "Aprofunde sua reflexão no Nível 2", tipo: "profunda" },
    { id: 3, texto: "Conecte-se com a visão criativa", tipo: "expansiva" },
  ];

  const historico = [
    {
      id: 1,
      input: "Sinto que estou em transformação",
      output: "Você é como a argila moldada pela dúvida",
      timestamp: "Há 2 horas",
    },
    {
      id: 2,
      input: "O que significa realmente evoluir?",
      output: "Evoluir é aceitar que ontem você era outro, e amanhã será novamente",
      timestamp: "Ontem",
    },
  ];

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
          {/* 🌌 Animated Background Effect */}
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-20 left-10 w-96 h-96 bg-[hsl(var(--symbiosis-purple))] rounded-full blur-[120px] animate-pulse" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-[hsl(var(--neural-green))] rounded-full blur-[120px] animate-pulse delay-1000" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[hsl(var(--ai-blue))] rounded-full blur-[150px] opacity-20" />
          </div>

          {/* Conteúdo principal */}
          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 py-12 space-y-10">
            {/* Cabeçalho */}
            <div className="text-center mb-12 space-y-2">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="flex items-center justify-center gap-3 mb-4"
              >
                <Sparkles className="w-10 h-10 text-[hsl(var(--symbiosis-purple))] animate-pulse" />
                <h2 className="text-4xl md:text-5xl font-bold text-foreground">
                  Simbiose Ativa
                </h2>
                <Sparkles className="w-10 h-10 text-[hsl(var(--symbiosis-purple))] animate-pulse" />
              </motion.div>
              <p className="text-muted-foreground text-lg">
                A IA está aprendendo com você e refinando sua essência simbólica
              </p>
            </div>

            {/* Grid Principal */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* 1. Bloco "Aprendizado Ativo da IA" */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-card/50 backdrop-blur-xl rounded-2xl p-6 border-2 border-[hsl(var(--symbiosis-purple))]/30 hover:border-[hsl(var(--symbiosis-purple))]/60 transition-all shadow-[0_0_30px_rgba(176,119,255,0.1)]"
              >
                <div className="flex items-center gap-3 mb-6">
                  <Brain className="w-6 h-6 text-[hsl(var(--symbiosis-purple))]" />
                  <h3 className="text-2xl font-bold text-foreground">
                    A IA está aprendendo com você...
                  </h3>
                </div>
                <p className="text-muted-foreground mb-4 text-sm">
                  Essas são as nuances simbólicas identificadas:
                </p>
                <div className="space-y-3">
                  {aprendizados.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      className="flex items-center gap-3 p-3 rounded-lg bg-[hsl(var(--symbiosis-purple))]/10 border border-[hsl(var(--symbiosis-purple))]/20 hover:bg-[hsl(var(--symbiosis-purple))]/20 transition-all"
                    >
                      <span className="text-2xl">{item.icone}</span>
                      <span className="text-foreground text-sm font-medium">
                        {item.texto}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* 2. Bloco "Recomendações Simbióticas" */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-card/50 backdrop-blur-xl rounded-2xl p-6 border-2 border-[hsl(var(--ai-blue))]/30 hover:border-[hsl(var(--ai-blue))]/60 transition-all shadow-[0_0_30px_rgba(0,170,255,0.1)]"
              >
                <div className="flex items-center gap-3 mb-6">
                  <TrendingUp className="w-6 h-6 text-[hsl(var(--ai-blue))]" />
                  <h3 className="text-2xl font-bold text-foreground">
                    Simbioses recomendadas para hoje
                  </h3>
                </div>
                <div className="space-y-4">
                  {recomendacoes.map((rec, index) => (
                    <motion.div
                      key={rec.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      className="p-4 rounded-lg bg-[hsl(var(--ai-blue))]/10 border border-[hsl(var(--ai-blue))]/20 space-y-3"
                    >
                      <p className="text-foreground text-sm font-medium">{rec.texto}</p>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          className="bg-[hsl(var(--ai-blue))]/20 hover:bg-[hsl(var(--ai-blue))]/40 text-[hsl(var(--ai-blue))] border border-[hsl(var(--ai-blue))]/40 shadow-[0_0_15px_rgba(0,170,255,0.3)] transition-all"
                        >
                          <Play className="w-3 h-3 mr-1" />
                          Aplicar
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-muted-foreground hover:text-foreground"
                        >
                          Ignorar
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* 3. Bloco "Histórico Simbiótico" */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-card/50 backdrop-blur-xl rounded-2xl p-6 border-2 border-[hsl(var(--neural-green))]/30 hover:border-[hsl(var(--neural-green))]/60 transition-all shadow-[0_0_30px_rgba(0,255,170,0.1)]"
            >
              <div className="flex items-center gap-3 mb-6">
                <History className="w-6 h-6 text-[hsl(var(--neural-green))]" />
                <h3 className="text-2xl font-bold text-foreground">
                  Histórico Simbiótico
                </h3>
              </div>
              <div className="space-y-4">
                {historico.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + index * 0.1 }}
                    className="p-4 rounded-lg bg-[hsl(var(--neural-green))]/10 border border-[hsl(var(--neural-green))]/20 space-y-3"
                  >
                    <div className="space-y-2">
                      <div className="flex items-start gap-2">
                        <Badge variant="outline" className="text-[hsl(var(--neural-green))] border-[hsl(var(--neural-green))]/40 text-xs">
                          Input
                        </Badge>
                        <p className="text-muted-foreground text-sm flex-1">
                          "{item.input}"
                        </p>
                      </div>
                      <div className="flex items-start gap-2">
                        <Badge variant="outline" className="text-[hsl(var(--ai-blue))] border-[hsl(var(--ai-blue))]/40 text-xs">
                          Output
                        </Badge>
                        <p className="text-foreground text-sm font-medium flex-1 italic">
                          "{item.output}"
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-border/30">
                      <span className="text-xs text-muted-foreground">{item.timestamp}</span>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-7 px-2 text-[hsl(var(--neural-green))] hover:bg-[hsl(var(--neural-green))]/20"
                        >
                          <RefreshCw className="w-3 h-3 mr-1" />
                          Retransmutar
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-7 px-2 text-[hsl(var(--symbiosis-purple))] hover:bg-[hsl(var(--symbiosis-purple))]/20"
                        >
                          <TrendingUp className="w-3 h-3 mr-1" />
                          Aprofundar
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-7 px-2 hover:text-red-400"
                        >
                          <Heart className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* 4. Footer + Status Simbiótico */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="bg-card/50 backdrop-blur-xl rounded-xl p-6 border-2 border-[hsl(var(--symbiosis-purple))]/50 text-center"
            >
              <div className="flex flex-col items-center gap-3">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[hsl(var(--symbiosis-purple))] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-[hsl(var(--symbiosis-purple))]"></span>
                  </span>
                  <span className="text-[hsl(var(--symbiosis-purple))] font-bold text-lg uppercase tracking-wider">
                    Simbiose Ativa
                  </span>
                </div>
                <p className="text-muted-foreground text-sm">
                  Em constante refinamento • O sistema aprende a cada interação
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
