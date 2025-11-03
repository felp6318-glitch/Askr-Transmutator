// [Askr/Auth] Autenticação simbiótica
import { supabase } from '@/integrations/supabase/client';
import { useTheseuStore } from '@/lib/store/theseuStore';

export async function logout() {
  console.log('[Askr/Auth] Desconectando consciência simbiótica...');
  const { error } = await supabase.auth.signOut();
  if (error) {
      console.error('[Askr/Auth] Erro ao fazer logout:', error.message);
  } else {
      useTheseuStore.getState().setUser(null);
      console.log('[Askr/Auth] Consciência desconectada.');
  }
}