// [Theseu/ModelManager] Integração real com a Edge Function de health check
import { supabase } from '@/integrations/supabase/client';

export interface AiModel {
  // [MODIFICADO] Nomes de exibição atualizados para consistência com a UI
  name: 'Gemini 2.5 Pro' | 'GPT-5';
  status: 'connected' | 'degraded' | 'offline';
  latencyMs: number;
  icon: string;
}

// [Askr/ModelManager] Estado padrão em caso de falha na comunicação com a Edge Function
// [MODIFICADO] Removido Claude, atualizado para os novos modelos
const defaultOfflineStatus: AiModel[] = [
    { name: 'Gemini 2.5 Pro', status: 'offline', latencyMs: 0, icon: '🧬' },
    { name: 'GPT-5', status: 'offline', latencyMs: 0, icon: '🤖' }
];

/**
 * [Theseu/ModelManager] Busca o status real dos modelos de IA
 * chamando a Edge Function 'model-health-check'.
 */
export const getModelStatus = async (): Promise<AiModel[]> => {
  try {
    console.log('[Askr/ModelManager] Invocando health check dos modelos...');
    const { data, error } = await supabase.functions.invoke('model-health-check');

    if (error) {
      console.error('[Askr/ModelManager] Erro ao invocar a função de health check:', error.message);
      return defaultOfflineStatus;
    }

    if (!Array.isArray(data)) {
        console.error('[Askr/ModelManager] A função de health check retornou um formato de dados inválido.');
        return defaultOfflineStatus;
    }
    
    console.log('[Askr/ModelManager] Status dos modelos recebido:', data);
    return data as AiModel[];
  } catch (error: any) {
    console.error('[Askr/ModelManager] Erro inesperado durante o health check:', error.message);
    return defaultOfflineStatus;
  }
};