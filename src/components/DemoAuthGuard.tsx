'use client';

import React, { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Grid3X3, Users, Package, ShoppingCart, TrendingUp, Banknote,
  Settings, LineChart, Lock, Mail, ArrowRight, CheckCircle2, ShieldCheck,
  LogOut, Sparkles, Server, Menu, X
} from 'lucide-react';

const DEMO_EMAIL = 'admin@solar.com';
const DEMO_PASSWORD = 'demo@solar2026';

export default function DemoAuthGuard({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showMoreSheet, setShowMoreSheet] = useState(false);

  useEffect(() => {
    try {
      const authState = localStorage.getItem('solaris_demo_auth');
      if (authState === 'true') {
        setIsAuthenticated(true);
      } else {
        setIsAuthenticated(false);
      }
    } catch (e) {
      setIsAuthenticated(false);
    }
  }, []);

  const handleLogin = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setLoading(true);
    setError('');

    setTimeout(() => {
      if (
        (email.trim().toLowerCase() === DEMO_EMAIL.toLowerCase() && password.trim() === DEMO_PASSWORD) ||
        (email.trim().toLowerCase() === 'admin' && password.trim() === 'admin') ||
        (email.trim().toLowerCase() === 'kashan' && password.trim() === '1234')
      ) {
        localStorage.setItem('solaris_demo_auth', 'true');
        setIsAuthenticated(true);
      } else {
        setError('Invalid demo credentials. Use the 1-Click Demo Login button below.');
      }
      setLoading(false);
    }, 400);
  };

  const handleQuickDemoLogin = () => {
    setEmail(DEMO_EMAIL);
    setPassword(DEMO_PASSWORD);
    setLoading(true);
    setTimeout(() => {
      localStorage.setItem('solaris_demo_auth', 'true');
      setIsAuthenticated(true);
      setLoading(false);
    }, 300);
  };

  const handleLogout = () => {
    localStorage.removeItem('solaris_demo_auth');
    setIsAuthenticated(false);
    setEmail('');
    setPassword('');
  };

  if (isAuthenticated === null) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0f172a', color: '#fff' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Sparkles className="animate-spin" size={24} style={{ color: '#10b981' }} />
          <span>Loading Cloud Demo...</span>
        </div>
      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════════
  // LOGIN SCREEN FOR UNAUTHENTICATED VISITORS
  // ═══════════════════════════════════════════════════════════════
  if (!isAuthenticated) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'radial-gradient(ellipse at top, #0f172a 0%, #020617 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        fontFamily: 'Inter, system-ui, sans-serif',
        color: '#ffffff'
      }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{
            maxWidth: '460px',
            width: '100%',
            background: 'rgba(30, 41, 59, 0.7)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(51, 65, 85, 0.8)',
            borderRadius: '20px',
            padding: '36px',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
          }}
        >
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '28px' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '4px 12px',
              borderRadius: '20px',
              background: 'rgba(16, 185, 129, 0.15)',
              border: '1px solid rgba(16, 185, 129, 0.4)',
              color: '#34d399',
              fontSize: '12px',
              fontWeight: 600,
              marginBottom: '16px'
            }}>
              <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
              Live Supabase Cloud Demo
            </div>

            <h1 style={{ fontSize: '24px', fontWeight: 800, margin: '0 0 6px 0', letterSpacing: '-0.5px' }}>
              Solaris ERP
            </h1>
            <p style={{ color: '#94a3b8', fontSize: '13.5px', margin: 0 }}>
              Solar & Renewable Energy Business Management
            </p>
          </div>

          {error && (
            <div style={{
              background: 'rgba(239, 68, 68, 0.15)',
              border: '1px solid #ef4444',
              color: '#f87171',
              padding: '10px 14px',
              borderRadius: '8px',
              fontSize: '13px',
              marginBottom: '18px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <span>{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#94a3b8', marginBottom: '6px' }}>
                Email Address
              </label>
              <div style={{ position: 'relative' }}>
                <Mail size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="admin@solar.com"
                  required
                  style={{
                    width: '100%',
                    padding: '12px 14px 12px 38px',
                    background: '#0f172a',
                    border: '1px solid #334155',
                    borderRadius: '10px',
                    color: '#ffffff',
                    fontSize: '14px',
                    outline: 'none'
                  }}
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#94a3b8', marginBottom: '6px' }}>
                Demo Password
              </label>
              <div style={{ position: 'relative' }}>
                <Lock size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
                <input
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  required
                  style={{
                    width: '100%',
                    padding: '12px 14px 12px 38px',
                    background: '#0f172a',
                    border: '1px solid #334155',
                    borderRadius: '10px',
                    color: '#ffffff',
                    fontSize: '14px',
                    outline: 'none'
                  }}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                padding: '13px',
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                color: '#ffffff',
                border: 'none',
                borderRadius: '10px',
                fontSize: '14px',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                marginTop: '4px',
                boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)'
              }}
            >
              {loading ? 'Entering Demo...' : (
                <>
                  Sign In to Live Demo <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          {/* Quick Access Card */}
          <div style={{
            marginTop: '24px',
            padding: '16px',
            background: 'rgba(15, 23, 42, 0.6)',
            border: '1px dashed #334155',
            borderRadius: '12px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '11.5px', color: '#94a3b8', marginBottom: '8px' }}>
              PROSPECTIVE CLIENT 1-CLICK ACCESS:
            </div>
            <button
              type="button"
              onClick={handleQuickDemoLogin}
              style={{
                background: 'rgba(56, 189, 248, 0.15)',
                border: '1px solid #0284c7',
                color: '#38bdf8',
                padding: '8px 16px',
                borderRadius: '8px',
                fontSize: '12.5px',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              ⚡ Click Here for Instant Demo Access
            </button>
            <div style={{ fontSize: '11px', color: '#64748b', marginTop: '8px', fontFamily: 'monospace' }}>
              admin@solar.com / demo@solar2026
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════════
  // AUTHENTICATED DEMO SHELL
  // ═══════════════════════════════════════════════════════════════
  const MOBILE_NAV_ITEMS = [
    { label: 'Dash', icon: Grid3X3, href: '/' },
    { label: 'Sales', icon: TrendingUp, href: '/sales' },
    { label: 'Products', icon: Package, href: '/products' },
    { label: 'Accounts', icon: Users, href: '/accounts' },
    { label: 'More', icon: Menu, href: '#', isMore: true }
  ];

  const MORE_MENU_ITEMS = [
    { label: 'Purchases', icon: ShoppingCart, href: '/purchases' },
    { label: 'Vouchers', icon: Banknote, href: '/vouchers' },
    { label: 'Reports', icon: LineChart, href: '/reports' },
    { label: 'Settings', icon: Settings, href: '/settings' },
  ];

  const cls = (...args: (string | boolean | undefined | null)[]) => args.filter(Boolean).join(' ');

  return (
    <>
      {/* Top Demo Status Banner */}
      <div style={{
        background: 'linear-gradient(90deg, #064e3b 0%, #0f172a 100%)',
        color: '#ffffff',
        borderBottom: '1px solid rgba(16, 185, 129, 0.3)',
        padding: '8px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        fontSize: '12.5px',
        fontFamily: 'Inter, system-ui, sans-serif',
        zIndex: 9999
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{
            backgroundColor: '#10b981',
            color: '#000000',
            fontWeight: 800,
            padding: '2px 8px',
            borderRadius: '12px',
            fontSize: '10.5px',
            textTransform: 'uppercase'
          }}>
            Cloud Demo
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#a7f3d0' }}>
            <Server size={13} /> Supabase PostgreSQL Connected
          </span>
        </div>

        <button
          onClick={handleLogout}
          style={{
            backgroundColor: 'rgba(239, 68, 68, 0.2)',
            color: '#fca5a5',
            border: '1px solid rgba(239, 68, 68, 0.4)',
            borderRadius: '6px',
            padding: '4px 10px',
            fontSize: '11.5px',
            fontWeight: 600,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}
          title="Sign out of demo"
        >
          <LogOut size={12} /> Exit Demo
        </button>
      </div>

      {/* Main ERP App Content Shell */}
      <div style={{ position: 'relative', minHeight: 'calc(100vh - 40px)', paddingBottom: '70px' }}>
        {children}

        {/* Mobile Bottom Navigation */}
        <nav className="mobile-bottom-nav">
          {MOBILE_NAV_ITEMS.map(item => {
            const Icon = item.icon;
            const active = item.href === '/' ? pathname === '/' : pathname === item.href;
            return (
              <button
                key={item.label}
                onClick={item.isMore ? () => setShowMoreSheet(true) : () => router.push(item.href)}
                className={cls('nav-tab', active && 'active')}
                style={{ background: 'none', border: 'none', cursor: 'pointer' }}
              >
                <Icon size={active ? 22 : 20} strokeWidth={active ? 2.5 : 2} />
                <span style={{ fontWeight: active ? 700 : 500 }}>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Mobile "More" Menu Sheet Drawer */}
      <AnimatePresence>
        {showMoreSheet && (
          <>
            <motion.div
              className="sheet-overlay open"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowMoreSheet(false)}
            />
            <motion.div
              className="sheet-content open"
              style={{ paddingBottom: '20px' }}
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              <div className="sheet-header">
                <h3 className="sheet-title">Explore ERP Modules</h3>
                <button className="btn-ghost-sm" onClick={() => setShowMoreSheet(false)} style={{ margin: 0 }}>
                  <X size={18} />
                </button>
              </div>
              <div className="sheet-body" style={{ padding: '16px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                {MORE_MENU_ITEMS.map(item => {
                  const Icon = item.icon;
                  const active = pathname === item.href;
                  return (
                    <button
                      key={item.label}
                      onClick={() => { router.push(item.href); setShowMoreSheet(false); }}
                      style={{
                        padding: '16px', borderRadius: '12px', border: '1.5px solid var(--c-border)',
                        background: active ? 'var(--c-primary-light)' : 'var(--c-bg-input)',
                        color: active ? 'var(--c-primary-dark)' : 'var(--c-text)',
                        display: 'flex', flexDirection: 'column', gap: '8px', textAlign: 'left',
                        cursor: 'pointer', transition: 'var(--transition)'
                      }}
                    >
                      <Icon size={20} strokeWidth={2} />
                      <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
