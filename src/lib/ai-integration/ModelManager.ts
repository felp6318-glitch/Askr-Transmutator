// [Theseu/ModelManager] Simulação de status dos modelos de IA

export interface AiModel {
  name: 'Gemini' | 'Claude' | 'GPT-4';
  status: 'connected' | 'degraded' | 'offline';
  latencyMs: number;
  icon: string;
}

/**
 * [Theseu/ModelManager] Retorna status simulado dos modelos
 * Futura integração real com APIs
 */
export const getModelStatus = async (): Promise<AiModel[]> => {
  // Simular delay de rede
  await new Promise(resolve => setTimeout(resolve, 300));

  return [
    {
      name: 'Gemini',
      status: 'connected',
      latencyMs: Math.floor(Math.random() * 100) + 50,
      icon: '🧬'
    },
    {
      name: 'Claude',
      status: Math.random() > 0.7 ? 'degraded' : 'connected',
      latencyMs: Math.floor(Math.random() * 150) + 60,
      icon: '🧠'
    },
    {
      name: 'GPT-4',
      status: Math.random() > 0.8 ? 'offline' : 'connected',
      latencyMs: Math.floor(Math.random() * 120) + 70,
      icon: '🤖'
    }
  ];
};
