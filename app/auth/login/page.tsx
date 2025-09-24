'use client';

import { Button } from '@/components/ui/button';
import { signIn } from 'next-auth/react';

const LoginPage = () => {
  return (
    <div className="flex flex-col gap-4 items-center justify-center min-h-svh">
      <Button onClick={() => signIn('google')}>Login Via Google</Button>
    </div>
  );
};

export default LoginPage;
