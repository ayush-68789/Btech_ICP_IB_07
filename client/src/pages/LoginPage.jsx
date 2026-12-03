import React, { useState } from 'react';
import { ArrowRight, Eye, EyeOff, LockKeyhole, Sun } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

function getMessage(error) {
  const apiError = error?.response?.data?.error;
  const detailMessage = apiError?.details?.[0]?.message;
  if (detailMessage) return detailMessage;
  if (apiError?.code === 'NOT_FOUND' && error?.config?.url?.includes('/auth/register')) {
    return 'Registration is unavailable on the API currently running. Restart the SolarSense server from the project’s server folder and try again.';
  }
  return apiError?.message || 'Sign-in failed. Check your details and try again.';
}

export default function LoginPage({ onLoginSuccess, onBackHome, initialMode = 'login', onModeChange }) {
  const { login, register } = useAuth();
  const [isRegistering, setIsRegistering] = useState(initialMode === 'register');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);
    try {
      const user = isRegistering
        ? await register({ name: name.trim(), email: email.trim(), password })
        : await login({ email: email.trim(), password });
      onLoginSuccess(user);
    } catch (requestError) {
      setError(getMessage(requestError));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-[72vh] bg-[#f5f7f1] px-4 py-12 sm:py-20 grid place-items-center">
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-xl shadow-slate-900/5 sm:p-9">
        <div className="mb-7 flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-800 text-white"><Sun size={22} /></span>
          <div><p className="text-xs font-bold uppercase tracking-[.15em] text-emerald-800">SolarSense</p><p className="mt-1 text-xs text-slate-500">Your solar account</p></div>
        </div>
        <div className="mb-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-[11px] font-semibold text-emerald-800"><LockKeyhole size={13} /> Secure SolarSense account</span>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900">{isRegistering ? 'Create your account' : 'Welcome back'}</h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-500">{isRegistering ? 'Register to save and manage your solar planning activity.' : 'Sign in to continue to your SolarSense account.'}</p>
        </div>

        <form className="space-y-4" onSubmit={submit}>
          {isRegistering && <div><label htmlFor="team-name" className="mb-1.5 block text-xs font-semibold text-slate-700">Full name</label><input id="team-name" name="name" type="text" autoComplete="name" required minLength={2} maxLength={80} value={name} onChange={(event) => setName(event.target.value)} className="w-full rounded-lg border border-slate-300 px-3.5 py-3 text-sm outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15" /></div>}
          <div>
            <label htmlFor="team-email" className="mb-1.5 block text-xs font-semibold text-slate-700">Email address</label>
            <input id="team-email" name="email" type="email" autoComplete="username" required maxLength={254} value={email} onChange={(event) => setEmail(event.target.value)} className="w-full rounded-lg border border-slate-300 px-3.5 py-3 text-sm outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15" />
          </div>
          <div>
            <label htmlFor="team-password" className="mb-1.5 block text-xs font-semibold text-slate-700">Password</label>
            <div className="relative">
              <input id="team-password" name="password" type={showPassword ? 'text' : 'password'} autoComplete={isRegistering ? 'new-password' : 'current-password'} required minLength={isRegistering ? 8 : undefined} maxLength={72} value={password} onChange={(event) => setPassword(event.target.value)} className="w-full rounded-lg border border-slate-300 px-3.5 py-3 pr-11 text-sm outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15" />
              <button type="button" className="absolute inset-y-0 right-0 grid w-11 place-items-center text-slate-500 hover:text-slate-800" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword((current) => !current)}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button>
            </div>
          </div>
          {error && <p role="alert" className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-3 text-xs leading-relaxed text-rose-800">{error}</p>}
          <button disabled={isSubmitting} type="submit" className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-wait disabled:opacity-60">
            {isSubmitting ? (isRegistering ? 'Creating account…' : 'Signing in…') : (isRegistering ? 'Create account' : 'Sign in')} {!isSubmitting && <ArrowRight size={16} />}
          </button>
        </form>
        <p className="mt-5 text-center text-xs text-slate-500">{isRegistering ? 'Already have an account?' : 'New to SolarSense?'} <button type="button" onClick={() => { const nextMode = isRegistering ? 'login' : 'register'; setIsRegistering(!isRegistering); setError(''); onModeChange?.(nextMode); }} className="font-semibold text-emerald-800 hover:text-emerald-700">{isRegistering ? 'Sign in' : 'Create an account'}</button></p>
        {isRegistering && <p className="mt-3 text-center text-[10px] leading-relaxed text-slate-500">Use at least 8 characters for your password. New accounts have customer access.</p>}
        {onBackHome && <button type="button" onClick={onBackHome} className="mt-3 w-full text-center text-[11px] font-semibold text-emerald-800 hover:text-emerald-700">Back to SolarSense</button>}
      </section>
    </main>
  );
}
