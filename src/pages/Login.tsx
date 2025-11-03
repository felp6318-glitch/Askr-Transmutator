import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Auth } from '@supabase/auth-ui-react';
import { ThemeSupa } from '@supabase/auth-ui-shared';
import { supabase } from '@/integrations/supabase/client';
import { useSession } from '@/providers/SessionProvider';
import { Brain } from 'lucide-react';

const Login = () => {
  const { session } = useSession();
  const navigate = useNavigate();

  useEffect(() => {
    if (session) {
      navigate('/');
    }
  }, [session, navigate]);

  return (
    <div className="min-h-screen w-full bg-background relative overflow-hidden flex items-center justify-center p-4">
      {/* 🌌 Animated Background Effect */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-96 h-96 bg-[hsl(var(--neural-green))] rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[hsl(var(--symbiosis-purple))] rounded-full blur-[120px] animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[hsl(var(--ai-blue))] rounded-full blur-[150px] opacity-20" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[hsl(var(--symbiosis-purple))] glow-symbiosis mb-4">
                <Brain className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-foreground">Bem-vindo ao ASKR</h1>
            <p className="text-muted-foreground mt-2">Acesse sua interface simbiótica.</p>
        </div>

        <div className="bg-card/50 backdrop-blur-xl rounded-2xl border border-border/50 p-8 shadow-2xl">
          <Auth
            supabaseClient={supabase}
            appearance={{
              theme: ThemeSupa,
              variables: {
                default: {
                  colors: {
                    brand: 'hsl(var(--symbiosis-purple))',
                    brandAccent: 'hsl(var(--symbiosis-purple))',
                    brandButtonText: 'white',
                    defaultButtonBackground: 'hsl(var(--card))',
                    defaultButtonBackgroundHover: 'hsl(var(--void-light))',
                    defaultButtonBorder: 'hsl(var(--border))',
                    defaultButtonText: 'hsl(var(--foreground))',
                    dividerBackground: 'hsl(var(--border))',
                    inputBackground: 'hsl(var(--background))',
                    inputBorder: 'hsl(var(--border))',
                    inputBorderHover: 'hsl(var(--ring))',
                    inputBorderFocus: 'hsl(var(--ring))',
                    inputText: 'hsl(var(--foreground))',
                    inputLabelText: 'hsl(var(--muted-foreground))',
                    inputPlaceholder: 'hsl(var(--muted-foreground))',
                    messageText: 'hsl(var(--foreground))',
                    messageTextDanger: 'hsl(var(--destructive))',
                    anchorTextColor: 'hsl(var(--primary))',
                    anchorTextHoverColor: 'hsl(var(--primary))',
                  },
                  radii: {
                    borderRadiusButton: 'var(--radius)',
                    buttonBorderRadius: 'var(--radius)',
                    inputBorderRadius: 'var(--radius)',
                  },
                },
              },
            }}
            providers={[]}
            localization={{
              variables: {
                sign_up: {
                  email_label: 'Endereço de e-mail',
                  password_label: 'Crie uma senha',
                  email_input_placeholder: 'seu@email.com',
                  password_input_placeholder: 'Sua senha',
                  button_label: 'Registrar',
                  social_provider_text: 'Entrar com {{provider}}',
                  link_text: 'Não tem uma conta? Registre-se',
                  confirmation_text: 'Verifique seu e-mail para o link de confirmação',
                },
                sign_in: {
                  email_label: 'Endereço de e-mail',
                  password_label: 'Sua senha',
                  email_input_placeholder: 'seu@email.com',
                  password_input_placeholder: 'Sua senha',
                  button_label: 'Entrar',
                  social_provider_text: 'Entrar com {{provider}}',
                  link_text: 'Já tem uma conta? Entre',
                },
                magic_link: {
                  email_input_label: 'Endereço de e-mail',
                  email_input_placeholder: 'seu@email.com',
                  button_label: 'Enviar link mágico',
                  link_text: 'Enviar um link mágico por e-mail',
                  confirmation_text: 'Verifique seu e-mail para o link mágico',
                },
                forgotten_password: {
                  email_label: 'Endereço de e-mail',
                  password_label: 'Sua nova senha',
                  email_input_placeholder: 'seu@email.com',
                  button_label: 'Enviar instruções de redefinição',
                  link_text: 'Esqueceu sua senha?',
                  confirmation_text: 'Verifique seu e-mail para o link de redefinição de senha',
                },
                update_password: {
                  password_label: 'Nova senha',
                  password_input_placeholder: 'Sua nova senha',
                  button_label: 'Atualizar senha',
                  confirmation_text: 'Sua senha foi atualizada',
                },
              },
            }}
            theme="dark"
          />
        </div>
      </div>
    </div>
  );
};

export default Login;