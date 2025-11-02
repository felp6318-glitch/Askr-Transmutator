// [Theseu/Store] Estado global simbiótico via Zustand
import { create } from 'zustand';

type NeuralStatus = 'idle' | 'processing' | 'done';
type AIModel = 'gpt-4' | 'claude' | 'gemini';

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
  activeModel: 'gpt-4',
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
