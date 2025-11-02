-- 🧠 Criar tabela de usuários simbólicos
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  email TEXT,
  symbiosis_preferences JSONB
);

-- Habilitar RLS
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

-- Políticas RLS: usuário autenticado pode ver e criar
CREATE POLICY "Usuários autenticados visualizam users"
ON public.users
FOR SELECT
TO authenticated
USING (true);

CREATE POLICY "Usuários autenticados inserem users"
ON public.users
FOR INSERT
TO authenticated
WITH CHECK (true);

CREATE POLICY "Usuários autenticados atualizam seus dados"
ON public.users
FOR UPDATE
TO authenticated
USING (true);

-- 🔬 Criar tabela de padrões de simbiose
CREATE TABLE IF NOT EXISTS public.symbiosis_patterns (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  keywords TEXT[],
  preferred_style TEXT,
  tone TEXT,
  last_updated TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Habilitar RLS
ALTER TABLE public.symbiosis_patterns ENABLE ROW LEVEL SECURITY;

-- Políticas RLS
CREATE POLICY "Usuários visualizam padrões de simbiose"
ON public.symbiosis_patterns
FOR SELECT
TO authenticated
USING (true);

CREATE POLICY "Usuários inserem padrões de simbiose"
ON public.symbiosis_patterns
FOR INSERT
TO authenticated
WITH CHECK (true);

CREATE POLICY "Usuários atualizam padrões de simbiose"
ON public.symbiosis_patterns
FOR UPDATE
TO authenticated
USING (true);

-- Índices para performance
CREATE INDEX idx_symbiosis_patterns_user_id ON public.symbiosis_patterns(user_id);
CREATE INDEX idx_symbiosis_patterns_updated ON public.symbiosis_patterns(last_updated DESC);