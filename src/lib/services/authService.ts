// [Theseu/Auth] Autenticação anônima simbiótica
import { supabase } from '@/integrations/supabase/client';
import { useTheseuStore } from '@/lib/store/theseuStore';

export async function loginAnonymously() {
  console.log('[Theseu/Auth] Iniciando login anônimo simbiótico...');
  
  const { data, error } = await supabase.auth.signInAnonymously();
  
  if (error) {
    console.error('[Theseu/Auth]', error.message);
    return null;
  }
  
  useTheseuStore.getState().setUser(data.user);
  console.log('[Theseu/Auth] Consciência simbiótica conectada:', data.user.id);
  
  return data.user;
}
