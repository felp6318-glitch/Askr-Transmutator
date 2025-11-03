// @ts-nocheck
// [Askr/EdgeFunction] Transmutação Simbiótica IA - Versão com API Real (Google Gemini)
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const GEMINI_API_KEY = Deno.env.get('GEMINI_API_KEY');
// Usando o modelo 'gemini-1.5-flash'.
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`;

// [Askr/PromptV2] Função para construir o prompt simbiótico atualizada
function buildSymbioticPrompt(input: string, category: string, depth: string): string {
  const depthMap = {
    superficial: "Sua transmutação deve ser sutil, focada em clareza e fluidez, sem alterar a estrutura fundamental do pensamento original.",
    moderado: "Sua transmutação deve introduzir um nível moderado de abstração, usando metáforas e linguagem simbólica para enriquecer a intenção original.",
    profundo: "Sua transmutação deve ser uma reinterpretação completa, mergulhando na essência do texto para extrair e expressar seu núcleo filosófico ou poético de forma elevada.",
  };

  const categoryMap = {
    analitico: "Aplique um viés analítico, focando em lógica, estrutura e clareza conceitual para destilar a ideia central.",
    visionario: "Aplique um viés visionário, expandindo a ideia para explorar possibilidades futuras, inovação e seu potencial latente.",
    criativo: "Aplique um viés criativo, utilizando linguagem artística, imagens vívidas e expressão imaginativa para transformar a ideia.",
    filosofico: "Aplique um viés filosófico, aprofundando a reflexão sobre questões existenciais, significado e a condição humana.",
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
          maxOutputTokens: 2048,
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