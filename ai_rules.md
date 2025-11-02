## Objetivo do Produto

Construir o **Theseu**, um transmutador simbiótico humano-IA que transforma entradas textuais humanas em expressões refinadas (poéticas, analíticas ou filosóficas), usando múltiplos modelos de IA em pipeline cooperativo.  
**Objetivo imediato:** ativar transmutador IA funcional com chamada real via **Edge Function + Supabase**, usando **APIs diretas (ex: Google Gemini API)**.  
Métrica de sucesso: latência média <3s; taxa de retorno 60%+ em 7 dias; NPS ≥8.

---

## Stack e Preferências

- **Frontend:** React 18 + TypeScript + Tailwind + Framer Motion + Zustand  
- **Backend:** Supabase (PostgreSQL, Edge Functions, Auth anônima, RLS ativo)  
- **AI Integration:** APIs diretas (ex: Google Gemini API, com fallback Claude e GPT-4)  
- **UI:** shadcn-ui, Radix, Lucide, animações suaves; acessível (WCAG AA); responsiva  
- **Deploy:** Vercel + Supabase
- **Design:** cores simbióticas (verde neural, azul IA, roxo simbiose)  
- **Estilo de código:** ESLint + Prettier; nomes em inglês; UI em pt-BR  
- **Armazenamento temporário:** [Planejado] Redis (cache de contexto simbiótico)

---

## Limites de Mudanças (Produção Segura)

- **Banco de dados:** apenas **mudanças aditivas**
  - Adicionar colunas com default/nullable  
  - Nunca renomear ou remover colunas/tabelas sem migração aprovada  
- **APIs:** preservar contratos e tipos das Edge Functions (`/transmute`)  
- **Módulos críticos:** `transmutationService.ts`, `authService.ts`, `theseuStore.ts`, `Edge Functions`  
- **Privacidade:** logs sem PII; secrets apenas via Supabase Secrets  
- **Segurança:** RLS ativo em todas as tabelas com dados de usuário (`users`, `transmutations`, `symbiosis_patterns`)

---

## Forma de Trabalhar

1. Descrever o **plano** antes de alterar qualquer arquivo.  
2. Mostrar **diffs sucintos por arquivo** com justificativa técnica.  
3. Atualizar **seeds e instruções de teste** em cada entrega.  
4. Perguntar antes de assumir requisitos ambíguos.  
5. Se uma mudança for grande, propor **MVP incremental em 3 fases**.  
6. Não alterar módulos críticos sem validação explícita.  

---

## Qualidade

- Estados de loading, erro e vazio implementados.  
- Feedback visual e sensorial coerente (Framer Motion).  
- UI responsiva, acessível (ARIA e navegação por teclado).  
- Validação de entradas: texto não vazio; categorias válidas; profundidade coerente.  
- Seeds/fixtures mantêm consistência entre Supabase e UI.  

---

## Definição de Pronto (DoD)

- Fluxo completo de transmutação funcional (`input → output → save`).  
- Persistência real no Supabase (`transmutations`).  
- Histórico simbiótico conectado à base real.  
- Logs e erros tratados e exibidos claramente.  
- Testes manuais de transmutação e histórico passam com sucesso.  
- Nenhum segredo ou PII em logs.

---

## Roadmap (3 Fases)

### Fase 1 — Ativação Mínima Viável (Em Andamento)
*Objetivo: Realizar a primeira transmutação real de ponta a ponta.*
- **[ ] Auth:** Ativar a autenticação anônima na inicialização do aplicativo para obter um `user_id`.
- **[ ] UI:** Conectar o formulário `MainTransmutador` para chamar o `transmutationService`.
- **[ ] Backend:** Substituir a simulação na Edge Function `transmute` por uma chamada real a uma API de IA (ex: Google Gemini), usando secrets do Supabase.
- **[ ] UI:** Exibir o resultado da transmutação (output da IA) na interface.
- **[ ] Backend:** Após receber o output, salvar a transmutação completa (`input`, `output`, `user_id`, etc.) na tabela `transmutations`.
- **[ ] UI:** Conectar o `SimbioseAtivaPanel` para buscar e exibir o histórico real da tabela `transmutations`.

### Fase 2 — Consciência Simbiótica
- Estados neurais reativos (feedback de digitação em tempo real).  
- Multi-model fallback (Gemini → Claude → GPT-4) na Edge Function.  
- Aprendizado leve de estilo, salvando padrões na tabela `symbiosis_patterns`.

### Fase 3 — Polimento Neural
- Animações contextuais (typewriter, pulse, fade-in) para o output da IA.  
- Feedback sensorial (som, háptico, notificações).  
- UX totalmente responsivo, PWA, dark mode automático.