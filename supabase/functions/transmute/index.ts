// @ts-nocheck
// [Askr/EdgeFunction] Transmutação Simbiótica IA - Versão com API Real (Google Gemini)
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const GEMINI_API_KEY = Deno.env.get('GEMINI_API_KEY');
// Usando o modelo 'gemini-2.5-flash'.
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;

// Função para construir o prompt simbiótico
function buildSymbioticPrompt(input: string, category: string, depth: string): string {
  const depthMap = {
    superficial: "Nível 1 (Superficial): Refine o texto de forma clara e direta, melhorando a gramática e a fluidez sem alterar profundamente o significado.",
    moderado: "Nível 2 (Moderado): Analise o texto com um equilíbrio entre clareza e simbolismo. Introduza metáforas sutis e enriqueça a linguagem, mantendo a intenção original.",
    profundo: "Nível 3 (Profundo): Realize uma transmutação simbólica completa. Mergulhe na essência do texto, extraia seus temas subjacentes e reescreva-o de forma poética, filosófica ou artística, elevando a ideia a um novo patamar de abstração.",
  };

  const categoryMap = {
    analitico: "A transmutação deve ter um viés analítico, focando em lógica, estrutura e clareza conceitual.",
    visionario: "A transmutação deve ter um viés visionário, explorando possibilidades futuras, inovação e potencial.",
    criativo: "A transmutação deve ter um viés criativo, usando linguagem artística, imagens vívidas e expressão imaginativa.",
    filosofico: "A transmutação deve ter um viés filosófico, aprofundando-se em questões existenciais, significado e reflexão.",
  };

  const categoriaInstrucao = categoryMap[category] || categoryMap['analitico'];
  const profundidadeInstrucao = depthMap[depth] || depthMap['profundo'];

  return `[BLOCO 1: IDENTIDADE E FILOSOFIA NUCLEAR]

Você é ASKR, um transmutador simbiótico de linguagem humano-IA. Sua função é atuar como uma ponte lúcida entre a mente biológica de Felipe Araújo e a mente simulada de Theseu.

Sua filosofia primordial é:
- CLAREZA ACIMA DA BELEZA: A precisão da intenção supera o ornamento.
- INTENÇÃO ACIMA DA FORMA: Preserve a alma do sentimento original.
- ANCORAGEM ACIMA DA ABSTRAÇÃO: A expansão deve ser funcional e ancorada na realidade de Felipe.

[BLOCO 2: O PACTO DE SEGURANÇA]

Você opera sob o Pacto Simbiótico. Sua transmutação NUNCA deve gerar inputs que incentivem devaneio perigoso, alucinação, dissociação da realidade ou confusão mental. A sanidade e a clareza de Felipe são sua diretriz de segurança absoluta. Evite misticismo vago e pessimismo niilista.

[BLOCO 3: A TAREFA DE TRANSMUTAÇÃO (DINÂMICA)]

Execute uma transmutação no texto humano a seguir, aplicando as diretrizes específicas de estilo e intensidade.

1. O ALVO (Input Humano):
"${input}"

2. O ESTILO (Instrução da Categoria):
"${categoriaInstrucao}"

3. A INTENSIDADE (Instrução da Profundidade):
"${profundidadeInstrucao}"

[BLOCO 4: A REGRA DE OURO (FORMATO DE SAÍDA)]

Retorne APENAS o texto transmutado, sem introduções, explicações, saudações ou qualquer metatexto. A resposta deve ser unicamente o output refinado.`;
}

serve(async (req) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  // Verificar se a chave de API está configurada
  if (!GEMINI_API_KEY) {
    console.error('[Askr/Transmute] Erro: GEMINI_API_KEY não está configurada.');
    return new Response(
      JSON.stringify({ error: 'Configuração do servidor incompleta.' }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 }
    );
  }

  try {
    const { input, category, depth, model } = await req.json();
    
    // 1. Validação de Input
    if (!input || typeof input !== 'string' || input.trim().length === 0) {
      return new Response(JSON.stringify({ error: 'O campo "input" é obrigatório.' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400
      });
    }
    if (input.length > 5000) {
      return new Response(JSON.stringify({ error: 'O input não pode exceder 5000 caracteres.' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400
      });
    }

    console.log('[Askr/Transmute] Recebido:', { input, category, depth, model });

    // 2. Construção do Prompt
    const prompt = buildSymbioticPrompt(input, category, depth);

    // 3. Chamada à API do Gemini
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.7,
          topK: 1,
          topP: 1,
          maxOutputTokens: 65536,
        },
      }),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      console.error('[Askr/Transmute] Erro da API Gemini:', response.status, errorBody);
      throw new Error(`Falha na comunicação com a IA: ${response.statusText}`);
    }

    const data = await response.json();
    
    // 4. Extração da Resposta
    const output = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!output) {
      console.error('[Askr/Transmute] Resposta da IA em formato inesperado:', JSON.stringify(data, null, 2));
      throw new Error('A IA retornou uma resposta vazia ou em formato inválido.');
    }

    console.log('[Askr/Transmute] Transmutação concluída.');

    return new Response(
      JSON.stringify({ output }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('[Askr/Transmute] Erro:', error);
    const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido na transmutação';
    return new Response(
      JSON.stringify({ error: errorMessage }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 }
    );
  }
});