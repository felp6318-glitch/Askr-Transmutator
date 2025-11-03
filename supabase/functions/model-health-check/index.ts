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

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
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

async function pingClaude() {
  const apiKey = Deno.env.get('CLAUDE_API_KEY');
  if (!apiKey) return { status: 'offline', latencyMs: 0 };

  const url = 'https://api.anthropic.com/v1/messages';
  const body = {
    model: "claude-3-haiku-20240307",
    max_tokens: 1,
    messages: [{ role: "user", content: "ping" }],
  };

  try {
    const startTime = performance.now();
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json',
      },
      body: JSON.stringify(body),
    });
    const endTime = performance.now();

    if (!response.ok) throw new Error(`Claude API error: ${response.status}`);
    return { status: 'connected', latencyMs: endTime - startTime };
  } catch (error) {
    console.error("Claude Ping Error:", error.message);
    return { status: 'offline', latencyMs: 0 };
  }
}

async function pingOpenAI() {
  const apiKey = Deno.env.get('OPENAI_API_KEY');
  if (!apiKey) return { status: 'offline', latencyMs: 0 };

  const url = 'https://api.openai.com/v1/chat/completions';
  const body = {
    model: "gpt-4",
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
    const modelPings = [pingGemini(), pingClaude(), pingOpenAI()];
    const results = await Promise.allSettled(modelPings);

    const modelDefinitions = [
      { name: 'Gemini', icon: '🧬' },
      { name: 'Claude', icon: '🧠' },
      { name: 'GPT-4', icon: '🤖' },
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