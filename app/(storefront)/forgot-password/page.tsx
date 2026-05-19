'use client';
import { useState } from 'react';
import { sendOtp, resetPassword } from '@/app/actions';
import { useRouter } from 'next/navigation';

export default function ForgotPasswordPage() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const router = useRouter();

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    const formData = new FormData();
    formData.append('email', email);

    const res = await sendOtp(formData);
    
    if (res.success) {
      setStep(2);
      // Demo log
      console.log('OTP sent for demo purposes.');
    } else {
      setError(res.error || 'Failed to send OTP');
    }
    
    setIsSubmitting(false);
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    const formData = new FormData();
    formData.append('email', email);
    formData.append('otp', otp);
    formData.append('newPassword', newPassword);

    const res = await resetPassword(formData);
    
    if (res.success) {
      setIsSuccess(true);
      setTimeout(() => {
        router.push('/login');
      }, 3000);
    } else {
      setError(res.error || 'Failed to reset password');
    }
    
    setIsSubmitting(false);
  };

  return (
    <div style={{ paddingTop: '150px', minHeight: '80vh', display: 'flex', justifyContent: 'center', backgroundColor: 'var(--color-secondary)' }}>
      <div style={{ width: '100%', maxWidth: '400px', backgroundColor: 'var(--color-white)', padding: '3rem', border: '1px solid var(--border)', height: 'fit-content' }}>
        <h1 style={{ fontSize: '1.5rem', marginBottom: '2rem', textAlign: 'center', color: 'var(--color-primary)' }}>RESET PASSWORD</h1>
        
        {isSuccess ? (
          <div style={{ textAlign: 'center', color: '#137333' }}>
            Password reset successful! Redirecting to login...
          </div>
        ) : (
          <>
            {error && <div style={{ color: 'red', marginBottom: '1rem', fontSize: '0.8rem' }}>{error}</div>}
            
            {step === 1 ? (
              <form onSubmit={handleSendOtp} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-gray-600)' }}>Enter your email address and we'll send you an OTP to reset your password.</p>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '0.5rem', color: 'var(--color-primary)' }}>Email</label>
                  <input type="email" required value={email} onChange={e => setEmail(e.target.value)} style={{ width: '100%', padding: '1rem', border: '1px solid var(--border)' }} />
                </div>
                <button type="submit" disabled={isSubmitting} style={{ backgroundColor: 'var(--color-primary)', color: 'white', padding: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '1rem', border: 'none', cursor: isSubmitting ? 'not-allowed' : 'pointer' }}>
                  {isSubmitting ? 'Sending...' : 'Send OTP'}
                </button>
                <div style={{ marginTop: '1rem', textAlign: 'center', fontSize: '0.9rem', color: 'var(--color-gray-600)' }}>
                  <a href="/login" style={{ color: 'var(--color-primary)', fontWeight: 500, textDecoration: 'underline' }}>Back to Login</a>
                </div>
              </form>
            ) : (
              <form onSubmit={handleResetPassword} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-gray-600)' }}>Enter the OTP sent to {email}</p>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '0.5rem', color: 'var(--color-primary)' }}>OTP</label>
                  <input type="text" required value={otp} onChange={e => setOtp(e.target.value)} style={{ width: '100%', padding: '1rem', border: '1px solid var(--border)' }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '0.5rem', color: 'var(--color-primary)' }}>New Password</label>
                  <input type="password" required value={newPassword} onChange={e => setNewPassword(e.target.value)} style={{ width: '100%', padding: '1rem', border: '1px solid var(--border)' }} />
                </div>
                <button type="submit" disabled={isSubmitting} style={{ backgroundColor: 'var(--color-primary)', color: 'white', padding: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '1rem', border: 'none', cursor: isSubmitting ? 'not-allowed' : 'pointer' }}>
                  {isSubmitting ? 'Resetting...' : 'Reset Password'}
                </button>
              </form>
            )}
          </>
        )}
      </div>
    </div>
  );
}
