import { useEffect, useState } from 'react';
import { Loader2, LogOut } from 'lucide-react';
import { supabase, supabaseConfigured } from '../lib/supabase';
import { Button } from '../components/ui/Button';
import { AdminLayout } from './AdminLayout';
import { LoginForm } from './LoginForm';
import { AdminDashboard } from './AdminDashboard';

function useNoIndex() {
  useEffect(() => {
    document.title = 'Admin · Siddhi Deshpande';
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);
}

/**
 * /admin — signs in with Supabase Auth, then checks the database (is_admin())
 * that this account is listed in admin_users. The real protection is Row Level
 * Security: a non-admin session gets no rows even if this UI were bypassed.
 */
export default function AdminPage() {
  useNoIndex();
  const [session, setSession] = useState(undefined); // undefined = still loading
  const [authorized, setAuthorized] = useState(null); // null = not checked yet
  const [notice, setNotice] = useState('');

  useEffect(() => {
    if (!supabaseConfigured) return undefined;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((_event, next) => setSession(next));
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!session) {
      setAuthorized(null);
      return;
    }
    let alive = true;
    supabase.rpc('is_admin').then(({ data, error }) => {
      if (!alive) return;
      if (error || data !== true) {
        setNotice('This account does not have admin access.');
        supabase.auth.signOut();
        setAuthorized(false);
      } else {
        setNotice('');
        setAuthorized(true);
      }
    });
    return () => {
      alive = false;
    };
  }, [session]);

  if (!supabaseConfigured) {
    return (
      <AdminLayout>
        <h1 className="text-2xl font-semibold tracking-tight">Admin is not configured</h1>
        <p className="mt-3 max-w-prose text-sm leading-relaxed text-muted">
          Set <code className="font-mono text-fg">VITE_SUPABASE_URL</code> and{' '}
          <code className="font-mono text-fg">VITE_SUPABASE_ANON_KEY</code> in your environment variables (see{' '}
          <code className="font-mono text-fg">.env.example</code>), then rebuild.
        </p>
      </AdminLayout>
    );
  }

  const loading = session === undefined || (session && authorized === null);
  if (loading) {
    return (
      <AdminLayout>
        <p className="flex items-center gap-2 text-sm text-muted">
          <Loader2 size={16} className="animate-spin" aria-hidden="true" /> Checking your session…
        </p>
      </AdminLayout>
    );
  }

  if (!session || !authorized) {
    return (
      <AdminLayout>
        <LoginForm notice={notice} />
      </AdminLayout>
    );
  }

  return (
    <AdminLayout
      actions={
        <Button variant="ghost" size="sm" onClick={() => supabase.auth.signOut()}>
          <LogOut size={14} aria-hidden="true" /> Sign out
        </Button>
      }
    >
      <AdminDashboard />
    </AdminLayout>
  );
}
