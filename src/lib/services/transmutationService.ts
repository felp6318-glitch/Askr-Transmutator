// [Askr/Transmutation] Serviços de transmutação simbiótica
import { supabase } from '@/integrations/supabase/client';
import { useTheseuStore } from '@/lib/store/theseuStore';

interface TransmuteParams {
  input: string;
  category: string;
  depth: string;
  model: string;
}

// [MODIFICADO] Adicionado 'model' para garantir a persistência correta
interface SaveTransmutationParams {
  input: string;
  output: string;
  category: string;
  depth: string;
  model: string;
}

// 🚀 TRANSMUTAR TEXTO – Chamada via Edge Function
export async function transmuteText({ input, category, depth, model }: TransmuteParams): Promise<string> {
  console.log('[Askr/Transmute] Iniciando transmutação simbiótica...');
  useTheseuStore.getState().setNeuralStatus('processing');

  try {
    const { data, error } = await supabase.functions.invoke('transmute', {
      body: { input, category, depth, model },
    });

    if (error) throw error;

    useTheseuStore.getState().setNeuralStatus('done');
    console.log('[Askr/Transmute] Transmutação completa.');
    
    // A função invoke retorna o corpo da resposta diretamente
    return data.output;
  } catch (error: any) {
    console.error('[Askr/Transmute]', error.message);
    useTheseuStore.getState().setNeuralStatus('idle');
    throw error;
  }
}

// 💾 GRAVAR TRANSMUTAÇÃO – Supabase
// [MODIFICADO] A função agora recebe o modelo usado na transmutação
export async function saveTransmutation({ input, output, category, depth, model }: SaveTransmutationParams) {
  const user = useTheseuStore.getState().user;

  if (!user) {
    console.error('[Askr/DB] Usuário não autenticado');
    return;
  }

  // Mapeia o valor de string do depth para o integer correspondente no DB
  const depthMap: { [key: string]: number } = {
    superficial: 1,
    moderado: 2,
    profundo: 3,
  };
  const depthAsInteger = depthMap[depth] || 3; // Default para 3 se algo der errado

  console.log('[Askr/DB] Gravando memória simbólica...');

  const { error } = await supabase.from('transmutations').insert({
    user_id: user.id,
    input,
    output,
    category,
    depth: depthAsInteger,
    model, // [MODIFICADO] Usando o modelo passado como parâmetro
  });

  if (error) {
    console.error('[Askr/DB]', error.message);
    throw error;
  }

  console.log('[Askr/DB] Memória simbólica gravada.');
}

// 🧠 BUSCAR HISTÓRICO SIMBÓLICO – Supabase
export async function fetchTransmutationHistory() {
  const user = useTheseuStore.getState().user;

  if (!user) {
    console.error('[Askr/History] Usuário não autenticado');
    return [];
  }

  console.log('[Askr/History] Acessando memória simbólica...');

  const { data, error } = await supabase
    .from('transmutations')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('[Askr/History]', error.message);
    return [];
  }

  console.log('[Askr/History] Memórias recuperadas:', data.length);
  return data;
}