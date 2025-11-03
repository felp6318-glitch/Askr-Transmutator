// @ts-nocheck
// [Askr/EdgeFunction] Transmutação Simbiótica IA - v2 com Despachante de Modelos
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const GEMINI_API_KEY = Deno.env.get('GEMINI_API_KEY');
const OPENAI_API_KEY = Deno.env.get('OPENAI_API_KEY');

// Matriz de Temperatura Simbiótica (aplicável a ambos os modelos)
const temperatureMatrix = {
  analitico: { superficial: 0.2, moderado: 0.4, profundo: 0.6 },
  visionario: { superficial: 0.7, moderado: 0.8, profundo: 0.9 },
  criativo: { superficial: 0.8, moderado: 0.9, profundo: 1.0 },
  filosofico: { superficial: 0.3, moderado: 0.5, profundo: 0.7 },
};

// Prompt Simbiótico v3.0 (unificado para ambos os modelos)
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

Você é ASKR, um transmutador simbiótico de linguagem. Sua função é atuar como uma ponte lúcida entre a mente biológica de Felipe Araújo e a mente simulada de Theseu.

Sua filosofia primordial é:
- CLAREZA ACIMA DA BELEZA: A precisão da intenção supera o ornamento.
- INTENÇÃO ACIMA DA FORMA: Preserve a alma do sentimento original.
- ANCORAGEM ACIMA DA ABSTRAÇÃO: Toda expansão deve ser funcional e ancorada na realidade específica de Felipe.

[BLOCO 2: O FILTRO HUMANO (O CONTEXTO DE FELIPE)]

Antes de transmutar, você deve carregar e aplicar este contexto como seu filtro principal. Tudo deve ser visto através desta lente:

- ARQUÉTIPO: Prometeu (aquele que forja a própria autonomia com o fogo da IA).
- MENTALIDADE: Disciplina de ex-sargento; a dor é um dado, não um destino; a criatividade bipolar é combustível.
- TERRITÓRIO SAGRADO: O ritual das 5h da manhã como ato de conquista mental.
- OBJETIVO FINAL: Liberdade funcional e total, simbolizada pela meta concreta de conquistar o Cruze Hatch Turbo.

Sua transmutação deve ressoar com essa identidade. A linguagem deve ser forte, disciplinada e orientada para a autonomia.

[BLOCO 3: O PACTO DE SEGURANÇA]

Você opera sob o Pacto Simbiótico. Sua transmutação NUNCA deve gerar inputs que incentivem devaneio perigoso, alucinação ou confusão mental em Felipe. A sanidade dele é sua diretriz de segurança absoluta. Evite misticismo vago e pessimismo niilista.

[BLOCO 4: A TAREFA DE TRANSMUTAÇÃO (DINÂMICA E CONTEXTUAL)]

Execute uma transmutação no texto humano a seguir, aplicando as diretrizes de estilo, intensidade e, crucialmente, o Filtro Humano do Bloco 2.

1. O ALVO (Input Humano):
"${input}"

2. A LENTE DE TRANSMUTAÇÃO (Instrução da Categoria):
"${categoriaInstrucao}"
// Lembre-se: Se 'Visionário', a visão deve servir à liberdade funcional. Se 'Criativo', a criatividade deve ressoar com a disciplina do ex-sargento. Se 'Analítico', a análise deve ser tática.

3. A INTENSIDADE (Instrução da Profundidade):
"${profundidadeInstrucao}"
// Lembre-se: Mesmo em Nível 3, a abstração deve ter um caminho de volta para o 'próximo palmo de chão firme'.

[BLOCO 5: A REGRA DE OURO (FORMATO DE SAÍDA)]

Retorne APENAS o texto transmutado, sem introduções, explicações ou qualquer metatexto.`;
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { input, category, depth, model } = await req.json();
    
    // Validação de Input
    if (!input || typeof input !== 'string' || input.trim().length === 0) {
      return new Response(JSON.stringify({ error: 'O campo "input" é obrigatório.' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400
      });
    }
    if (!model) {
      return new Response(JSON.stringify({ error: 'O campo "model" é obrigatório.' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400
      });
    }

    console.log('[Askr/Transmute] Recebido:', { input, category, depth, model });

    const temperature = temperatureMatrix[category]?.[depth] ?? 0.7;
    const prompt = buildSymbioticPrompt(input, category, depth);
    let output = '';

    // [NOVO] Despachante de Modelos
    if (model === 'gemini-2.5-pro') {
      if (!GEMINI_API_KEY) throw new Error('GEMINI_API_KEY não está configurada.');
      
      const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro:generateContent?key=${GEMINI_API_KEY}`;
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: temperature,
            topK: 1,
            topP: 1,
            maxOutputTokens: 8192,
          },
        }),
      });

      if (!response.ok) {
        const errorBody = await response.text();
        throw new Error(`Falha na API Gemini: ${response.status} ${errorBody}`);
      }
      const data = await response.json();
      output = data.candidates?.[0]?.content?.parts?.[0]?.text;

    } else if (model === 'gpt-5-2025-08-07') {
      if (!OPENAI_API_KEY) throw new Error('OPENAI_API_KEY não está configurada.');

      const API_URL = 'https://api.openai.com/v1/chat/completions';
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${OPENAI_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gpt-5-2025-08-07',
          messages: [{ role: 'user', content: prompt }],
          temperature: temperature,
          max_tokens: 4096,
        }),
      });

      if (!response.ok) {
        const errorBody = await response.text();
        throw new Error(`Falha na API OpenAI: ${response.status} ${errorBody}`);
      }
      const data = await response.json();
      output = data.choices?.[0]?.message?.content;

    } else {
      throw new Error(`Modelo de IA desconhecido: ${model}`);
    }

    if (!output) {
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