## Objetivo do Produto

Construir o **Askr**, um transmutador simbiótico humano-IA que transforma entradas textuais humanas em expressões refinadas (poéticas, analíticas ou filosóficas), usando múltiplos modelos de IA em pipeline cooperativo.  
**Objetivo imediato:** ativar transmutador IA funcional com chamada real via **Edge Function + Supabase**, usando **APIs diretas (`gemini-2.5-flash` e `gpt-5-2025-08-07` obrigatórios)**.  
Métrica de sucesso: latência média <3s; taxa de retorno 60%+ em 7 dias; NPS ≥8.

---

## Stack e Preferências

- **Frontend:** React 18 + TypeScript + Tailwind + Framer Motion + Zustand  
- **Backend:** Supabase (PostgreSQL, Edge Functions, Auth por E-mail/Senha, RLS ativo)  
- **AI Integration (Fonte da Verdade):** A integração de IA deve usar **exclusivamente** os seguintes identificadores de modelo. Esta é a diretriz final e não deve ser alterada sem a aprovação explícita do gestor do projeto.
    - **Google:** `gemini-2.5-flash`
    - **OpenAI:** `gpt-5-2025-08-07`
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
- **Auth:** **Autenticação por E-mail/Senha funcional.** O `SessionProvider` garante que o `user_id` persistente seja usado.
- **Serviços:** Estrutura de serviços (`transmutationService`) completa.
- **Transmutação IA (Real):** A Edge Function `transmute` está implementada, utiliza o modelo **`gemini-2.5-flash`**, aplica a **Matriz de Temperatura Simbiótica** e usa a **Mente Simbiótica v3.0** (prompt detalhado).
- **Persistência:** O `transmutationService` salva o input/output na tabela `transmutations` após uma transmutação bem-sucedida.
- **Histórico Simbiótico (UI):** O `SimbioseAtivaPanel` agora busca e exibe o histórico real da tabela `transmutations` usando `fetchTransmutationHistory`, garantindo a recuperação da memória do usuário autenticado.

### ⚠️ **Mockup/Placeholder (Simulado)**
- **Monitoramento de IA:** O `IaConnectedPanel` exibe status e latência simulados do `ModelManager`.
- **Padrões de Simbiose:** A tabela `symbiosis_patterns` existe, mas não é utilizada.
- **Aprendizados/Recomendações:** O `SimbioseAtivaPanel` utiliza dados *hardcoded* para aprendizados/recomendações.

### ❌ **Planejado mas Não Implementado**
- **Inteligência Reativa:** Sem monitoramento de input em tempo real (WebSocket/SSE) ou aprendizado de estilo do usuário. (PRÓXIMA TAREFA)
- **Cache:** Redis para cache contextual não implementado.
- **Fallback de Modelos:** O fallback entre modelos de IA é apenas visual, sem lógica real.

---

## Roadmap Simbiótico

### 🚀 Fase 1 — Ativação Mínima Viável (CONCLUÍDA)
*Objetivo: Realizar a primeira transmutação real de ponta a ponta e garantir a persistência da memória.*

#### **Tarefas Técnicas:**
1.  **Auth:** Ativar a autenticação por E-mail/Senha e garantir a persistência do `user_id`. **(CONCLUÍDO)**
2.  **Backend (Edge Function):** Substituir a simulação na Edge Function `transmute` por uma chamada real a uma API de IA (`gemini-2.5-flash`). **(CONCLUÍDO)**
3.  **UI (Transmutador):** Conectar o formulário `MainTransmutador` para chamar o `transmutationService`. **(CONCLUÍDO)**
4.  **UI (Resultado):** Exibir o resultado da transmutação. **(CONCLUÍDO)**
5.  **Backend (Persistência):** Salvar a transmutação completa na tabela `transmutations`. **(CONCLUÍDO)**
6.  **UI (Histórico):** Conectar o `SimbioseAtivaPanel` para buscar e exibir o histórico real da tabela `transmutations` usando `fetchTransmutationHistory`. **(CONCLUÍDO)**

---

### 🌐 Fase 2 — Consciência Simbiótica (INICIANDO)
*Objetivo: Implementar inteligência real e adaptação ao usuário.*

#### **Tarefas Técnicas:**
1.  **Estados Neurais Reativos:** Detectar digitação no `Textarea` para atualizar o estado no Zustand, refletindo visualmente a atividade neural. **(CONCLUÍDO)**
2.  **Multi-Model Fallback Real:** Implementar lógica de fallback na Edge Function (ex: tentar `gemini-2.5-flash`, se falhar, tentar `gpt-5-2025-08-07`).
3.  **Aprendizado de Estilo (MVP):** Após uma transmutação bem-sucedida, extrair palavras-chave e tom do input/output e salvar na tabela `symbiosis_patterns`. Usar esses dados para enriquecer prompts futuros.
4.  **Monitoramento Real:** Atualizar `ModelManager` para fazer "health checks" reais nas APIs de IA (`gemini-2.5-flash`, `gpt-5-2025-08-07`) e exibir o status no `IaConnectedPanel`.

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