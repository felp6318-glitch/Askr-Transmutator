// [Theseu/Store] Estado global simbiótico via Zustand
import { create } from 'zustand';

type NeuralStatus = 'idle' | 'processing' | 'done';
// [MODIFICADO] Atualizando os identificadores de modelo para a fonte da verdade
type AIModel = 'gemini-2.5-pro' | 'gpt-5-2025-08-07';

interface TheseuState {
  neuralStatus: NeuralStatus;
  activeModel: AIModel;
  user: any | null;
  symbiosisPattern: string | null;
  
  // Estados neurais simbólicos
  isNeuralActive: boolean;
  isIaConnected: boolean;
  isSymbiosisActive: boolean;
  
  setUser: (user: any) => void;
  setNeuralStatus: (status: NeuralStatus) => void;
  setActiveModel: (model: AIModel) => void;
  setSymbiosisPattern: (pattern: string | null) => void;
  setNeuralActive: (val: boolean) => void;
  setIaConnected: (val: boolean) => void;
  setSymbiosisActive: (val: boolean) => void;
}

export const useTheseuStore = create<TheseuState>((set) => ({
  neuralStatus: 'idle',
  // [MODIFICADO] Atualizando o modelo padrão
  activeModel: 'gemini-2.5-pro',
  user: null,
  symbiosisPattern: null,
  
  // Estados neurais simbólicos
  isNeuralActive: false,
  isIaConnected: false,
  isSymbiosisActive: false,

  setUser: (user) => set({ user }),
  setNeuralStatus: (status) => set({ neuralStatus: status }),
  setActiveModel: (model) => set({ activeModel: model }),
  setSymbiosisPattern: (pattern) => set({ symbiosisPattern: pattern }),
  setNeuralActive: (val) => set({ isNeuralActive: val }),
  setIaConnected: (val) => set({ isIaConnected: val }),
  setSymbiosisActive: (val) => set({ isSymbiosisActive: val }),
}));