import React, { lazy, Suspense, useEffect, useState } from 'react';
import { ArrowRight, ShieldAlert } from 'lucide-react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { EstimationProvider, useEstimation } from './context/EstimationContext';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import LoginPage from './pages/LoginPage';
import TeamDashboard from './pages/TeamDashboard';

const Estimate = lazy(() => import('./pages/Estimate'));
const ReportPage = lazy(() => import('./pages/Report'));
const TopBrands = lazy(() => import('./pages/TopBrands'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const Studies = lazy(() => import('./pages/Studies'));
const SolarStudyPage = lazy(() => import('./pages/SolarStudyPage'));

const PAGE_PATHS = {
  home: '/',
  estimate: '/estimate',
  report: '/report',
  brands: '/brands',
  about: '/about',
  contact: '/contact',
  studies: '/studies',
  login: '/login',
  register: '/register',
  admin: '/admin',
  sales: '/sales',
};

const PATH_PAGES = Object.fromEntries(Object.entries(PAGE_PATHS).map(([page, path]) => [path, page]));

function getPageFromPath() {
  const path = window.location.pathname.replace(/\/$/, '') || '/';
  if (path.startsWith('/studies/')) return 'study';
  return PATH_PAGES[path] || 'home';
}

function getStudySlugFromPath() {
  const match = window.location.pathname.match(/^\/studies\/([^/]+)\/?$/);
  return match ? decodeURIComponent(match[1]) : '';
}

function getWorkspaceForRole(role) {
  if (role === 'ADMIN') return 'admin';
  if (role === 'SALES') return 'sales';
  return 'home';
}

function LoadingWorkspace() {
  return <div className="min-h-[55vh] grid place-items-center text-sm text-slate-500" role="status">Loading your SolarSense workspace…</div>;
}

function AccessDenied({ currentRole, onContinue }) {
  return (
    <main className="min-h-[70vh] grid place-items-center bg-[#E0F2FE] px-4 py-12">
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xl shadow-slate-900/5">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-amber-50 text-amber-800"><ShieldAlert size={22} /></span>
        <h1 className="mt-5 text-xl font-semibold text-slate-900">This workspace isn’t available to your role</h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-500">Your {currentRole} account can’t open this area. Access is checked by the server as well as the client.</p>
        <button type="button" onClick={onContinue} className="mt-6 inline-flex items-center gap-2 rounded-lg bg-emerald-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-800">Open my workspace <ArrowRight size={15} /></button>
      </section>
    </main>
  );
}

function AppContent() {
  const { user, isLoading } = useAuth();
  const { recalculateFromConsumption } = useEstimation();
  const [activePage, setActivePage] = useState(getPageFromPath);

  const navigateTo = (page, { replace = false, slug } = {}) => {
    const path = page === 'study' && slug
      ? `/studies/${encodeURIComponent(slug)}`
      : (PAGE_PATHS[page] || PAGE_PATHS.home);
    if (window.location.pathname !== path) {
      if (replace) window.history.replaceState({}, '', path);
      else window.history.pushState({}, '', path);
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const onPopState = () => setActivePage(getPageFromPath());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (isLoading) return;
    const isPublicPage = activePage === 'home' || activePage === 'login' || activePage === 'register';
    if (!user && !isPublicPage) {
      window.sessionStorage.setItem('solarsense:returnAfterLogin', `${window.location.pathname}${window.location.search}`);
      navigateTo('login', { replace: true });
      return;
    }
    if (user && (activePage === 'login' || activePage === 'register')) {
      navigateTo(getWorkspaceForRole(user.role), { replace: true });
    }
  }, [activePage, isLoading, user]);

  useEffect(() => {
    if (!user || activePage !== 'estimate') return;
    const pendingBill = Number(window.sessionStorage.getItem('solarsense:pendingMonthlyBill'));
    if (!Number.isFinite(pendingBill) || pendingBill <= 0) return;
    window.sessionStorage.removeItem('solarsense:pendingMonthlyBill');
    const monthlyUnits = Math.max(1, Math.round(pendingBill / 8));
    recalculateFromConsumption('monthly_units', monthlyUnits, 8);
  }, [activePage, recalculateFromConsumption, user]);

  const isPrivatePage = activePage === 'admin' || activePage === 'sales';
  const isPublicPage = activePage === 'home' || activePage === 'login' || activePage === 'register';
  const canViewProtectedPage = !isLoading && Boolean(user);
  const requiredRole = activePage === 'admin' ? 'ADMIN' : 'SALES';
  const ownWorkspace = getWorkspaceForRole(user?.role);
  const activeStudySlug = activePage === 'study' ? getStudySlugFromPath() : '';

  const handleLoginSuccess = (authenticatedUser) => {
    const roleWorkspace = getWorkspaceForRole(authenticatedUser.role);
    const returnPath = window.sessionStorage.getItem('solarsense:returnAfterLogin');
    window.sessionStorage.removeItem('solarsense:returnAfterLogin');
    if (authenticatedUser.role === 'CUSTOMER' && returnPath && returnPath !== '/login' && returnPath !== '/register' && returnPath !== '/admin' && returnPath !== '/sales') {
      window.history.replaceState({}, '', returnPath);
      setActivePage(getPageFromPath());
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    navigateTo(roleWorkspace, { replace: true });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#E0F2FE] font-sans text-slate-900 selection:bg-emerald-500 selection:text-white">
      {!isPrivatePage && <Navbar activePage={activePage} setActivePage={navigateTo} />}
      <div className="flex-1">
        {(activePage === 'login' || activePage === 'register') && <LoginPage initialMode={activePage === 'register' ? 'register' : 'login'} onModeChange={(mode) => navigateTo(mode)} onLoginSuccess={handleLoginSuccess} onBackHome={() => navigateTo('home')} />}
        {!isPublicPage && isLoading && <LoadingWorkspace />}
        {isPrivatePage && !isLoading && user && user.role !== requiredRole && <AccessDenied currentRole={user.role} onContinue={() => navigateTo(ownWorkspace, { replace: true })} />}
        {isPrivatePage && !isLoading && user && user.role === requiredRole && <TeamDashboard role={requiredRole} onLogout={() => navigateTo('login', { replace: true })} />}
        <Suspense fallback={<LoadingWorkspace />}>
          {(isPublicPage || canViewProtectedPage) && <>
            {activePage === 'home' && <Home onStartEstimate={(monthlyBill) => {
              if (monthlyBill) window.sessionStorage.setItem('solarsense:pendingMonthlyBill', String(monthlyBill));
              else window.sessionStorage.removeItem('solarsense:pendingMonthlyBill');
              navigateTo('estimate');
            }} onExploreBrands={() => navigateTo('brands')} />}
            {activePage === 'estimate' && <Estimate />}
            {activePage === 'report' && <ReportPage />}
            {activePage === 'brands' && <TopBrands onStartEstimate={() => navigateTo('estimate')} />}
            {activePage === 'about' && <About onNavigate={navigateTo} onStartEstimate={() => navigateTo('estimate')} />}
            {activePage === 'contact' && <Contact onStartEstimate={() => navigateTo('estimate')} />}
            {activePage === 'studies' && <Studies onNavigate={navigateTo} />}
            {activePage === 'study' && <SolarStudyPage slug={activeStudySlug} onNavigate={navigateTo} onStartEstimate={() => navigateTo('estimate')} />}
          </>}
        </Suspense>
      </div>
      {!isPrivatePage && <Footer onNavigate={navigateTo} />}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <EstimationProvider>
          <AppContent />
        </EstimationProvider>
      </LanguageProvider>
    </AuthProvider>
  );
}
