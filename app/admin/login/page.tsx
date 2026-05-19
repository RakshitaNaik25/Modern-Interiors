'use client';
import React, { useState } from 'react';
import { adminLogin } from '@/app/actions';

export default function LoginPage() {
  const [error, setError] = useState('');
  const [isPending, setIsPending] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setIsPending(true);
    const formData = new FormData(e.currentTarget);
    const res = await adminLogin(formData);
    if (res?.error) {
      setError(res.error);
      setIsPending(false);
    }
  };

  return (
    <div style={{
      display: 'flex',
      minHeight: '100vh',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #0C1820 0%, #111D27 50%, #1C2B2D 100%)',
    }}>
      <div style={{
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.08)',
        backdropFilter: 'blur(20px)',
        padding: '3rem 2.5rem',
        borderRadius: '16px',
        width: '100%',
        maxWidth: '420px',
        boxShadow: '0 24px 64px rgba(0,0,0,0.4)',
      }}>
        {/* Logo / Brand */}
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div style={{
            width: '56px',
            height: '56px',
            background: 'linear-gradient(135deg, #5C8B6E, #3D6B52)',
            borderRadius: '14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.25rem',
            fontSize: '1.5rem',
          }}>
            🏠
          </div>
          <h1 style={{
            color: '#fff',
            fontSize: '1.4rem',
            fontWeight: 700,
            letterSpacing: '0.05em',
            fontFamily: "'DM Sans', sans-serif",
          }}>
            MODERN INTERIORS
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.82rem', marginTop: '0.4rem' }}>
            Admin Portal — Secure Access
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {error && (
            <div style={{
              background: 'rgba(255,107,107,0.1)',
              border: '1px solid rgba(255,107,107,0.3)',
              color: '#ff8888',
              fontSize: '0.85rem',
              textAlign: 'center',
              padding: '0.75rem 1rem',
              borderRadius: '8px',
            }}>
              {error}
            </div>
          )}

          <div>
            <label style={{
              display: 'block',
              fontSize: '0.72rem',
              color: 'rgba(255,255,255,0.4)',
              marginBottom: '0.5rem',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              fontWeight: 600,
            }}>
              Email / Username
            </label>
            <input
              name="email"
              type="text"
              required
              placeholder="admin"
              suppressHydrationWarning
              style={{
                width: '100%',
                padding: '0.85rem 1rem',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: '#fff',
                borderRadius: '8px',
                outline: 'none',
                fontSize: '0.95rem',
                fontFamily: "'DM Sans', sans-serif",
                transition: 'border-color 0.2s',
              }}
              onFocus={e => e.target.style.borderColor = '#5C8B6E'}
              onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
            />
          </div>

          <div>
            <label style={{
              display: 'block',
              fontSize: '0.72rem',
              color: 'rgba(255,255,255,0.4)',
              marginBottom: '0.5rem',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              fontWeight: 600,
            }}>
              Password
            </label>
            <input
              name="password"
              type="password"
              required
              placeholder="••••••••"
              suppressHydrationWarning
              style={{
                width: '100%',
                padding: '0.85rem 1rem',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: '#fff',
                borderRadius: '8px',
                outline: 'none',
                fontSize: '0.95rem',
                fontFamily: "'DM Sans', sans-serif",
                transition: 'border-color 0.2s',
              }}
              onFocus={e => e.target.style.borderColor = '#5C8B6E'}
              onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            suppressHydrationWarning
            style={{
              marginTop: '0.75rem',
              padding: '1rem',
              background: isPending
                ? 'rgba(92,139,110,0.5)'
                : 'linear-gradient(135deg, #5C8B6E, #3D6B52)',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              fontWeight: 700,
              cursor: isPending ? 'not-allowed' : 'pointer',
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              fontSize: '0.85rem',
              fontFamily: "'DM Sans', sans-serif",
              transition: 'opacity 0.2s, transform 0.2s',
              boxShadow: isPending ? 'none' : '0 6px 20px rgba(61,107,82,0.4)',
            }}
          >
            {isPending ? '⏳ Authenticating...' : '🔐 Secure Login'}
          </button>
        </form>

        <p style={{
          color: 'rgba(255,255,255,0.2)',
          fontSize: '0.75rem',
          textAlign: 'center',
          marginTop: '2rem',
        }}>
          Protected by Modern Interiors Security
        </p>
      </div>
    </div>
  );
}
