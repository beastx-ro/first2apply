import { LoginForm } from './components/loginForm';

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ authorization_id?: string | string[] }>;
}) {
  const { authorization_id } = await searchParams;

  return <LoginForm authorizationId={typeof authorization_id === 'string' ? authorization_id : undefined} />;
}
