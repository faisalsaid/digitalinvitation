import { auth } from '@/auth';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default async function Home() {
  const session = await auth();

  if (!session) {
    return (
      <div className="flex flex-col gap-4 items-center justify-center min-h-svh">
        <div>Hallo Guest</div>
        <Link href={'/auth/login'}>
          <Button>Login</Button>
        </Link>
      </div>
    );
  }

  const { user } = session;

  return (
    <div className="flex flex-col gap-4 items-center justify-center min-h-svh">
      <p>Halo {user.name}</p>
      <Button>Telusuri</Button>
    </div>
  );
}
