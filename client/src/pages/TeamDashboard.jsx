import React, { useCallback, useEffect, useState } from 'react';
import { Activity, ArrowUpRight, Check, CircleHelp, ClipboardList, LogOut, Plus, Settings2, ShieldCheck, Users } from 'lucide-react';
import { authAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

function requestMessage(error) {
  return error?.response?.data?.error?.message || 'The request could not be completed. Please try again.';
}

function DashboardHeader({ user, onLogout, roleLabel }) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex min-h-[76px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-7">
        <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-900 text-white"><ShieldCheck size={19} /></span><div><p className="text-sm font-bold text-slate-900">SolarSense <span className="font-normal text-slate-400">/</span> Team</p><p className="mt-0.5 text-[11px] text-slate-500">{roleLabel} workspace</p></div></div>
        <div className="flex items-center gap-3"><span className="hidden text-right sm:block"><span className="block text-xs font-semibold text-slate-800">{user.name}</span><span className="block text-[10px] text-slate-500">{user.email}</span></span><button type="button" onClick={onLogout} className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"><LogOut size={15} /> Sign out</button></div>
      </div>
    </header>
  );
}

function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [formError, setFormError] = useState('');
  const [notice, setNotice] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'SALES' });

  const loadUsers = useCallback(async () => {
    setLoading(true);
    setLoadError('');
    try {
      const response = await authAPI.listUsers();
      setUsers(response.data);
    } catch (error) {
      setLoadError(requestMessage(error));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadUsers(); }, [loadUsers]);

  const submit = async (event) => {
    event.preventDefault();
    setNotice('');
    setFormError('');
    setIsSubmitting(true);
    try {
      await authAPI.createUser(form);
      setForm({ name: '', email: '', password: '', role: 'SALES' });
      setNotice('Team account created.');
      await loadUsers();
    } catch (error) {
      setFormError(requestMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1.15fr)_minmax(320px,.85fr)]">
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="mb-5 flex items-start justify-between gap-3"><div><p className="text-[10px] font-bold uppercase tracking-[.14em] text-emerald-800">Access control</p><h2 className="mt-1.5 text-lg font-semibold text-slate-900">Team accounts</h2><p className="mt-1 text-xs text-slate-500">Active team members with a role-based workspace.</p></div><span className="grid h-9 w-9 place-items-center rounded-lg bg-emerald-50 text-emerald-800"><Users size={18} /></span></div>
        {loadError && <p role="alert" className="mb-4 rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800">{loadError}</p>}
        {loading ? <p className="py-8 text-center text-xs text-slate-500">Loading accounts…</p> : users.length === 0 ? <p className="rounded-lg border border-dashed border-slate-300 p-6 text-center text-xs text-slate-500">No team accounts found.</p> : <div className="overflow-x-auto"><table className="w-full min-w-[480px] text-left"><thead><tr className="border-b border-slate-200 text-[10px] uppercase tracking-wider text-slate-500"><th className="py-3 pr-3 font-semibold">Name</th><th className="py-3 pr-3 font-semibold">Email</th><th className="py-3 pr-3 font-semibold">Role</th><th className="py-3 font-semibold">Status</th></tr></thead><tbody>{users.map((account) => <tr key={account.id} className="border-b border-slate-100 text-xs last:border-0"><td className="py-3 pr-3 font-semibold text-slate-800">{account.name}</td><td className="py-3 pr-3 text-slate-600">{account.email}</td><td className="py-3 pr-3"><span className="rounded-full bg-slate-100 px-2 py-1 text-[9px] font-bold tracking-wide text-slate-700">{account.role}</span></td><td className="py-3"><span className={`inline-flex items-center gap-1.5 ${account.isActive ? 'text-emerald-700' : 'text-slate-500'}`}><i className={`h-1.5 w-1.5 rounded-full ${account.isActive ? 'bg-emerald-500' : 'bg-slate-400'}`} />{account.isActive ? 'Active' : 'Inactive'}</span></td></tr>)}</tbody></table></div>}
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="mb-5 flex items-start justify-between gap-3"><div><p className="text-[10px] font-bold uppercase tracking-[.14em] text-emerald-800">Administrator action</p><h2 className="mt-1.5 text-lg font-semibold text-slate-900">Create an account</h2><p className="mt-1 text-xs text-slate-500">New accounts must use a strong, unique password.</p></div><span className="grid h-9 w-9 place-items-center rounded-lg bg-emerald-50 text-emerald-800"><Plus size={18} /></span></div>
        <form className="space-y-3.5" onSubmit={submit}>
          <label className="block text-xs font-semibold text-slate-700">Full name<input required minLength={2} maxLength={80} autoComplete="name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-normal outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15" /></label>
          <label className="block text-xs font-semibold text-slate-700">Work email<input required type="email" maxLength={254} autoComplete="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-normal outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15" /></label>
          <label className="block text-xs font-semibold text-slate-700">Temporary password<input required type="password" minLength={12} maxLength={72} autoComplete="new-password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-normal outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15" /><span className="mt-1 block text-[10px] font-normal text-slate-500">At least 12 characters; max 72 UTF-8 bytes.</span></label>
          <label className="block text-xs font-semibold text-slate-700">Role<select value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value })} className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-normal outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15"><option value="SALES">Sales</option><option value="ADMIN">Admin</option></select></label>
          {formError && <p role="alert" className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800">{formError}</p>}
          {notice && <p role="status" className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-800"><Check size={14} />{notice}</p>}
          <button disabled={isSubmitting} type="submit" className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-800 disabled:opacity-60">{isSubmitting ? 'Creating…' : 'Create team account'} <ArrowUpRight size={15} /></button>
        </form>
      </section>
    </div>
  );
}

export default function TeamDashboard({ role, onLogout }) {
  const { user, logout } = useAuth();
  const isAdmin = role === 'ADMIN';
  const [logoutError, setLogoutError] = useState('');

  const signOut = async () => {
    try {
      await logout();
      onLogout();
    } catch {
      setLogoutError('The session could not be cleared. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-[#E0F2FE]">
      <DashboardHeader user={user} onLogout={signOut} roleLabel={isAdmin ? 'Admin' : 'Sales'} />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-7 sm:py-10">
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-[10px] font-bold uppercase tracking-[.16em] text-emerald-800">{isAdmin ? 'Platform administration' : 'Sales team'}</p><h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">{isAdmin ? 'Admin dashboard' : 'Sales dashboard'}</h1><p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-500">{isAdmin ? 'Manage team access and prepare the operational workspace.' : `Welcome back, ${user.name}. Your protected workspace is ready.`}</p></div><span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-200 bg-white px-3 py-2 text-[10px] font-semibold text-emerald-800"><Activity size={14} /> Signed in as {role}</span></div>
        {logoutError && <p role="alert" className="mb-5 rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800">{logoutError}</p>}
        {isAdmin ? <>
          <div className="mb-6 grid gap-4 sm:grid-cols-3"><div className="rounded-xl border border-slate-200 bg-white p-4"><p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Access model</p><p className="mt-2 text-lg font-semibold text-slate-900">Role-based</p><p className="mt-1 text-[10px] text-slate-500">Admin and Sales permissions</p></div><div className="rounded-xl border border-slate-200 bg-white p-4"><p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Authentication</p><p className="mt-2 text-lg font-semibold text-slate-900">HttpOnly session</p><p className="mt-1 text-[10px] text-slate-500">JWT cookie, server-checked</p></div><div className="rounded-xl border border-slate-200 bg-white p-4"><p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Next module</p><p className="mt-2 text-lg font-semibold text-slate-900">CRM foundation</p><p className="mt-1 text-[10px] text-slate-500">Not enabled in this phase</p></div></div>
          <AdminUsers />
          <section className="mt-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4"><Settings2 size={17} className="mt-0.5 text-amber-800" /><div><h2 className="text-xs font-semibold text-amber-950">Settings are not available yet</h2><p className="mt-1 text-[11px] leading-relaxed text-amber-900">The settings API is protected for Admin role and intentionally returns HTTP 501 until the next phase.</p></div></section>
        </> : <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]"><section className="rounded-xl border border-slate-200 bg-white p-6"><div className="flex items-start gap-3"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-emerald-50 text-emerald-800"><ClipboardList size={19} /></span><div><h2 className="text-base font-semibold text-slate-900">Sales workspace</h2><p className="mt-2 max-w-2xl text-xs leading-relaxed text-slate-500">Lead assignment, follow-ups and CRM records are deferred to the next phase. This dashboard contains no sample customer or lead data.</p></div></div><div className="mt-6 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-5 py-8 text-center"><CircleHelp size={21} className="mx-auto text-slate-400" /><p className="mt-3 text-xs font-semibold text-slate-700">CRM is not enabled</p><p className="mt-1 text-[10px] text-slate-500">Your assigned enquiries will appear here once the CRM is implemented.</p></div></section><aside className="rounded-xl border border-slate-200 bg-white p-5"><p className="text-[10px] font-bold uppercase tracking-[.13em] text-emerald-800">Account security</p><h2 className="mt-2 text-sm font-semibold text-slate-900">Your access is scoped</h2><p className="mt-2 text-xs leading-relaxed text-slate-500">Sales accounts cannot open Admin APIs or settings. Later lead queries will be restricted to the signed-in user on the server.</p></aside></div>}
      </main>
    </div>
  );
}
