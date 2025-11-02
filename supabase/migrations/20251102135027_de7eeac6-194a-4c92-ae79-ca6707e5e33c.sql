-- Criar tabela de transmutações simbólicas
CREATE TABLE IF NOT EXISTS public.transmutations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  input TEXT NOT NULL,
  output TEXT NOT NULL,
  category TEXT,
  depth INTEGER,
  model TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Habilitar RLS
ALTER TABLE public.transmutations ENABLE ROW LEVEL SECURITY;

-- Políticas RLS: usuário só vê suas próprias transmutações
CREATE POLICY "Usuários visualizam suas próprias transmutações"
ON public.transmutations
FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Usuários inserem suas próprias transmutações"
ON public.transmutations
FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Índice para consultas rápidas
CREATE INDEX idx_transmutations_user_id ON public.transmutations(user_id);
CREATE INDEX idx_transmutations_created_at ON public.transmutations(created_at DESC);