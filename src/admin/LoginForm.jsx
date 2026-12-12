import { useState } from 'react';
import { Loader2, Lock } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

const inputClass =
  'w-full rounded-lg border border-line bg-bg px-3.5 py-2.5 text-sm text-fg placeholder:text-subtle focus:border-accent-ring focus:outline-none focus:ring-2 focus:ring-accent-soft';

export function LoginForm({ notice }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    const { error: signInError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    // Same wording for every failure so the form doesn't reveal which accounts exist.
    if (signInError) setError('Sign-in failed. Check your email and password.');
    setBusy(false);
  };

  return (
    <div className="mx-auto max-w-sm pt-6 sm:pt-12">
      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-accent-soft text-accent">
        <Lock size={20} aria-hidden="true" />
      </span>
      <h1 className="mt-5 text-2xl font-semibold tracking-tight">Admin sign-in</h1>
      <p className="mt-2 text-sm text-muted">Private area for reading contact messages.</p>

      {notice && (
        <p role="alert" className="mt-6 rounded-lg border border-amber-500/30 bg-amber-500/5 px-3.5 py-3 text-sm text-amber-700 dark:text-amber-300">
          {notice}
        </p>
      )}

      <Card as="form" onSubmit={onSubmit} className="mt-6 space-y-4 p-6">
        <div>
          <label htmlFor="admin-email" className="mb-1.5 block text-sm font-medium">Email</label>
          <input id="admin-email" type="email" required autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label htmlFor="admin-password" className="mb-1.5 block text-sm font-medium">Password</label>
          <input id="admin-password" type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className={inputClass} />
        </div>
        {error && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{error}</p>}
        <Button type="submit" variant="primary" className="w-full" disabled={busy}>
          {busy && <Loader2 size={16} className="animate-spin" aria-hidden="true" />}
          {busy ? 'Signing in…' : 'Sign in'}
        </Button>
      </Card>
    </div>
  );
}
