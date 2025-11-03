import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSession } from '@/providers/SessionProvider';

const AuthGuard = ({ children }: { children: React.ReactNode }) => {
  const { session } = useSession();
  const navigate = useNavigate();

  useEffect(() => {
    if (!session) {
      navigate('/login', { replace: true });
    }
  }, [session, navigate]);

  if (session) {
    return <>{children}</>;
  }

  return null;
};

export default AuthGuard;