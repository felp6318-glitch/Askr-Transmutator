// @ts-nocheck
// [Askr/EdgeFunction] Health Check para Múltiplos Modelos de IA
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Latency threshold for 'degraded' status in milliseconds
const DEGRADED_THRESHOLD = 1500;

// --- Ping Functions for each AI Model ---

async function pingGemini() {
  const apiKey = Deno.env.get('GEMINI_API_KEY');
  if (!apiKey) return { status: 'offline', latencyMs: 0 };

  // [MODIFICADO] Atualizado para o modelo correto
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro:generateContent?key=${apiKey}`;
  const body = {
    contents: [{ parts: [{ text: "ping" }] }],
    generationConfig: { maxOutputTokens: 1 },
  };

  try {
    const startTime = performance.now();
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const endTime = performance.now();

    if (!response.ok) throw new Error(`Gemini API error: ${response.status}`);
    return { status: 'connected', latencyMs: endTime - startTime };
  } catch (error) {
    console.error("Gemini Ping Error:", error.message);
    return { status: 'offline', latencyMs: 0 };
  }
}

async function pingOpenAI() {
  const apiKey = Deno.env.get('OPENAI_API_KEY');
  if (!apiKey) return { status: 'offline', latencyMs: 0 };

  const url = 'https://api.openai.com/v1/chat/completions';
  const body = {
    // [MODIFICADO] Atualizado para o modelo correto
    model: "gpt-5-2025-08-07",
    max_tokens: 1,
    messages: [{ role: "user", content: "ping" }],
  };

  try {
    const startTime = performance.now();
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });
    const endTime = performance.now();

    if (!response.ok) throw new Error(`OpenAI API error: ${response.status}`);
    return { status: 'connected', latencyMs: endTime - startTime };
  } catch (error) {
    console.error("OpenAI Ping Error:", error.message);
    return { status: 'offline', latencyMs: 0 };
  }
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // [MODIFICADO] Removido Claude, mantendo apenas Gemini e OpenAI
    const modelPings = [pingGemini(), pingOpenAI()];
    const results = await Promise.allSettled(modelPings);

    // [MODIFICADO] Atualizado para os nomes de exibição corretos
    const modelDefinitions = [
      { name: 'Gemini 2.5 Pro', icon: '🧬' },
      { name: 'GPT-5', icon: '🤖' },
    ];

    const healthStatus = results.map((result, index) => {
      const model = modelDefinitions[index];
      if (result.status === 'fulfilled' && result.value) {
        const { status, latencyMs } = result.value;
        const finalStatus = status === 'connected' && latencyMs > DEGRADED_THRESHOLD ? 'degraded' : status;
        return { ...model, status: finalStatus, latencyMs: Math.round(latencyMs) };
      }
      // Handle rejected promises or unexpected empty values
      return { ...model, status: 'offline', latencyMs: 0 };
    });

    return new Response(JSON.stringify(healthStatus), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    });
  } catch (error) {
    console.error("Health Check Main Error:", error);
    return new Response(JSON.stringify({ error: 'Failed to perform health check' }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 500,
    });
  }
});