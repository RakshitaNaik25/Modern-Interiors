'use client';
import { signIn } from 'next-auth/react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './page.module.css'; // Let's use checkout's styles or create new

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await signIn('credentials', {
      redirect: false,
      email,
      password,
    });

    if (res?.error) {
      setError(res.error);
    } else {
      router.push('/account');
    }
  };

  return (
    <div style={{ paddingTop: '150px', minHeight: '80vh', display: 'flex', justifyContent: 'center', backgroundColor: 'var(--color-secondary)' }}>
      <div style={{ width: '100%', maxWidth: '400px', backgroundColor: 'var(--color-white)', padding: '3rem', border: '1px solid var(--border)' }}>
        <h1 style={{ fontSize: '1.5rem', marginBottom: '2rem', textAlign: 'center', color: 'var(--color-primary)' }}>SIGN IN</h1>
        {error && <div style={{ color: 'red', marginBottom: '1rem', fontSize: '0.8rem' }}>{error}</div>}
        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '0.5rem', color: 'var(--color-primary)' }}>Email</label>
            <input type="email" required onChange={e => setEmail(e.target.value)} style={{ width: '100%', padding: '1rem', border: '1px solid var(--border)' }} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '0.5rem', color: 'var(--color-primary)' }}>Password</label>
            <input type="password" required onChange={e => setPassword(e.target.value)} style={{ width: '100%', padding: '1rem', border: '1px solid var(--border)' }} />
          </div>
          <button type="submit" style={{ backgroundColor: 'var(--color-primary)', color: 'white', padding: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '1rem', border: 'none', cursor: 'pointer' }}>
            Sign In
          </button>
        </form>
        <div style={{ marginTop: '2rem', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <a href="/forgot-password" style={{ fontSize: '0.8rem', color: 'var(--color-gray-600)', textDecoration: 'underline' }}>Forgot Password?</a>
          <div style={{ fontSize: '0.9rem', color: 'var(--color-gray-600)' }}>
            Don't have an account? <a href="/register" style={{ color: 'var(--color-primary)', fontWeight: 500, textDecoration: 'underline' }}>Register</a>
          </div>
        </div>
      </div>
    </div>
  );
}
