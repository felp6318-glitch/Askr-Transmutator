## Objetivo do Produto

Construir o **Askr**, um transmutador simbiótico humano-IA que transforma entradas textuais humanas em expressões refinadas (poéticas, analíticas ou filosóficas), usando múltiplos modelos de IA em pipeline cooperativo.  
**Objetivo imediato:** ativar transmutador IA funcional com chamada real via **Edge Function + Supabase**, usando **APIs diretas (Google Gemini 2.5 Flash obrigatório)**.  
Métrica de sucesso: latência média <3s; taxa de retorno 60%+ em 7 dias; NPS ≥8.

---

## Stack e Preferências

- **Frontend:** React 18 + TypeScript + Tailwind + Framer Motion + Zustand  
- **Backend:** Supabase (PostgreSQL, Edge Functions, Auth anônima, RLS ativo)  
- **AI Integration:** APIs diretas (Google Gemini 2.5 Flash obrigatório, com fallback Claude e GPT-4)  
- **UI:** shadcn-ui, Radix, Lucide, animações suaves; acessível (WCAG AA); responsiva  
- **Deploy:** Vercel + Supabase
- **Design:** cores simbióticas (verde neural, azul IA, roxo simbiose)  
- **Estilo de código:** ESLint + Prettier; nomes em inglês; UI em pt-BR  
- **Armazenamento temporário:** [Planejado] Redis (cache de contexto simbiótico)

---

## Estado Atual da Simbiose (Diagnóstico)

### ✅ **Funcional e Operacional**
- **UI/UX:** Estrutura visual completa, responsiva, com sistema de design simbiótico (cores, animações) e navegação entre estados (`neural`/`ai`/`symbiosis`).
- **Backend:** Banco de dados Supabase com tabelas (`users`, `transmutations`, `symbiosis_patterns`) e RLS ativo.
- **Estado:** Zustand store configurado.
- **Auth:** Login anônimo funcional via `authService`, ativado na inicialização do `App.tsx`, e **funcionalidade de Logout implementada no `MainTransmutador`**.
- **Serviços:** Estrutura de serviços (`transmutationService`) completa.
- **Transmutação IA (Real):** A Edge Function `transmute` está implementada, utiliza o modelo **Gemini 2.5 Flash**, aplica a **Matriz de Temperatura Simbiótica** e usa a **Mente Simbiótica v3.0** (prompt detalhado).
- **Persistência:** O `transmutationService` salva o input/output na tabela `transmutations` após uma transmutação bem-sucedida.

### ⚠️ **Mockup/Placeholder (Simulado)**
- **Monitoramento de IA:** O `IaConnectedPanel` exibe status e latência simulados do `ModelManager`.
- **Histórico Simbiótico:** O `SimbioseAtivaPanel` utiliza dados *hardcoded* para aprendizados/recomendações e não busca o histórico real do banco de dados.
- **Padrões de Simbiose:** A tabela `symbiosis_patterns` existe, mas não é utilizada.

### ❌ **Planejado mas Não Implementado**
- **UI (Histórico):** Conectar o `SimbioseAtivaPanel` para buscar e exibir o histórico real da tabela `transmutations` usando `fetchTransmutationHistory`. (Próxima tarefa)
- **Inteligência Reativa:** Sem monitoramento de input em tempo real (WebSocket/SSE) ou aprendizado de estilo do usuário.
- **Cache:** Redis para cache contextual não implementado.
- **Fallback de Modelos:** O fallback entre modelos de IA é apenas visual, sem lógica real.

---

## Roadmap Simbiótico

### 🚀 Fase 1 — Ativação Mínima Viável (CONCLUÍDA)
*Objetivo: Realizar a primeira transmutação real de ponta a ponta.*

#### **Tarefas Técnicas:**
1.  **Auth:** Ativar a autenticação anônima na inicialização do aplicativo para obter um `user_id`. **(CONCLUÍDO)**
2.  **Backend (Edge Function):** Substituir a simulação na Edge Function `transmute` por uma chamada real a uma API de IA (Gemini 2.5 Flash), usando secrets do Supabase. **(CONCLUÍDO)**
3.  **UI (Transmutador):** Conectar o formulário `MainTransmutador` para chamar o `transmutationService`, que por sua vez invoca a Edge Function. Implementar estados de loading. **(CONCLUÍDO)**
4.  **UI (Resultado):** Exibir o resultado da transmutação (output da IA) na interface, com uma animação sutil. **(CONCLUÍDO)**
5.  **Backend (Persistência):** Após receber o output, chamar `saveTransmutation` para salvar a transmutação completa (`input`, `output`, `user_id`, etc.) na tabela `transmutations`. **(CONCLUÍDO)**
6.  **UI (Histórico):** Conectar o `SimbioseAtivaPanel` para buscar e exibir o histórico real da tabela `transmutations` usando `fetchTransmutationHistory`. **(PENDENTE)**

#### **Pontos de Atenção:**
- **UX:** Usar `sonner` para toasts de sucesso ou erro. O loader deve ser visualmente coeso com o design.
- **Segurança:** Validar e limitar o tamanho do input na Edge Function.

---

### 🌐 Fase 2 — Consciência Simbiótica
*Objetivo: Implementar inteligência real e adaptação ao usuário.*

#### **Tarefas Técnicas:**
1.  **Estados Neurais Reativos:** Detectar digitação no `Textarea` para atualizar o estado no Zustand, refletindo visualmente a atividade neural.
2.  **Multi-Model Fallback Real:** Implementar lógica de fallback na Edge Function (ex: tentar Gemini, se falhar, tentar Claude).
3.  **Aprendizado de Estilo (MVP):** Após uma transmutação bem-sucedida, extrair palavras-chave e tom do input/output e salvar na tabela `symbiosis_patterns`. Usar esses dados para enriquecer prompts futuros.
4.  **Monitoramento Real:** Atualizar `ModelManager` para fazer "health checks" reais nas APIs de IA e exibir o status no `IaConnectedPanel`.

---

### 🎨 Fase 3 — Polimento Neural
*Objetivo: Criar uma interface 100% responsiva, reativa e sensorial.*

#### **Tarefas Técnicas:**
1.  **Animações Contextuais:** Implementar efeito "typewriter" para o output da IA.
2.  **Feedback Sensorial:** Adicionar sons sutis e feedback háptico (mobile) para eventos importantes (ex: transmutação concluída).
3.  **UX Mobile:** Otimizar a interface para gestos de toque e garantir performance em dispositivos móveis.
4.  **PWA:** Adicionar manifest para tornar o aplicativo instalável.

---

### 🌍 Fase 4 — Migração Open Source
*Objetivo: Garantir a portabilidade total do projeto para uma stack independente.*

#### **Tarefas Técnicas:**
1.  **Exportação:** Preparar o código para ser executado fora do ambiente Lovable, configurando `vite.config.ts` e variáveis de ambiente.
2.  **Deploy:** Criar scripts e documentação para deploy do frontend (Vercel/Netlify) e das Edge Functions (Supabase CLI).
3.  **Documentação:** Criar um `README.md` robusto explicando a filosofia simbiótica, a arquitetura e como contribuir.