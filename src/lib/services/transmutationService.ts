// [Theseu/Transmutation] Serviços de transmutação simbiótica
import { supabase } from '@/integrations/supabase/client';
import { useTheseuStore } from '@/lib/store/theseuStore';

interface TransmuteParams {
  input: string;
  category: string;
  depth: number;
  model: string;
}

interface SaveTransmutationParams {
  input: string;
  output: string;
  category: string;
  depth: number;
}

// 🚀 TRANSMUTAR TEXTO – Chamada via Edge Function
export async function transmuteText({ input, category, depth, model }: TransmuteParams): Promise<string> {
  console.log('[Theseu/Transmute] Iniciando transmutação simbiótica...');
  useTheseuStore.getState().setNeuralStatus('processing');

  try {
    const { data, error } = await supabase.functions.invoke('transmute', {
      body: { input, category, depth, model },
    });

    if (error) throw error;

    useTheseuStore.getState().setNeuralStatus('done');
    console.log('[Theseu/Transmute] Transmutação completa.');
    
    return data.output;
  } catch (error: any) {
    console.error('[Theseu/Transmute]', error.message);
    useTheseuStore.getState().setNeuralStatus('idle');
    throw error;
  }
}

// 💾 GRAVAR TRANSMUTAÇÃO – Supabase
export async function saveTransmutation({ input, output, category, depth }: SaveTransmutationParams) {
  const user = useTheseuStore.getState().user;
  const model = useTheseuStore.getState().activeModel;

  if (!user) {
    console.error('[Theseu/DB] Usuário não autenticado');
    return;
  }

  console.log('[Theseu/DB] Gravando memória simbólica...');

  const { error } = await supabase.from('transmutations').insert({
    user_id: user.id,
    input,
    output,
    category,
    depth,
    model,
  });

  if (error) {
    console.error('[Theseu/DB]', error.message);
    throw error;
  }

  console.log('[Theseu/DB] Memória simbólica gravada.');
}

// 🧠 BUSCAR HISTÓRICO SIMBÓLICO – Supabase
export async function fetchTransmutationHistory() {
  const user = useTheseuStore.getState().user;

  if (!user) {
    console.error('[Theseu/History] Usuário não autenticado');
    return [];
  }

  console.log('[Theseu/History] Acessando memória simbólica...');

  const { data, error } = await supabase
    .from('transmutations')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('[Theseu/History]', error.message);
    return [];
  }

  console.log('[Theseu/History] Memórias recuperadas:', data.length);
  return data;
}
