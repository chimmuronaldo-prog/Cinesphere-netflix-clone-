import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Crown, LogOut, Palette, ShieldCheck, Sparkles, UserCheck } from 'lucide-react';
import { useApp } from '../context/useApp';
import { CineSphereLogo } from '../components/CineSphereLogo';
import type { UserProfile } from '../types/media';

const PLANS: {
  name: UserProfile['plan'];
  price: string;
  perks: string[];
}[] = [
  {
    name: 'CineBasic',
    price: '$8.99/mo',
    perks: ['1080p Full HD Streaming', '1 Concurrent Screen', 'Ad-Free Library'],
  },
  {
    name: 'CinePlus 4K',
    price: '$15.99/mo',
    perks: ['4K Ultra HD + Dolby Vision', '4 Concurrent Screens', '100 Offline Downloads'],
  },
  {
    name: 'CineSphere Studio',
    price: '$22.99/mo',
    perks: [
      'Everything in CinePlus 4K',
      'Fan Art Creator Profile & Tipping',
      'Early Access Premiere Screenings',
    ],
  },
];

export const Account: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialPlan = (searchParams.get('plan') as UserProfile['plan']) || 'CinePlus 4K';

  const {
    user,
    authLoading,
    signIn,
    signUp,
    signInDemo,
    signOut,
    updateUserProfile,
    selectSubscriptionPlan,
    wishlistIds,
    subscribedEmail,
  } = useApp();

  const [authMode, setAuthMode] = useState<'signin' | 'signup'>(
    searchParams.get('plan') ? 'signup' : 'signin'
  );
  const [name, setName] = useState('');
  const [email, setEmail] = useState(subscribedEmail || '');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [selectedPlan, setSelectedPlan] = useState<UserProfile['plan']>(initialPlan);
  const [creatorHandle, setCreatorHandle] = useState(user?.creatorHandle || '@cinesphere_artist');
  const [creatorBio, setCreatorBio] = useState(
    user?.creatorBio || 'Digital concept artist crafting alternate neon movie posters.'
  );

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (!email.trim() || !password.trim()) {
      setAuthError('Email and password are required.');
      return;
    }
    try {
      if (authMode === 'signup') {
        await signUp(name || 'CineSphere Member', email, password, selectedPlan);
      } else {
        await signIn(email, password);
      }
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Authentication failed.');
    }
  };

  if (!user) {
    return (
      <main className="min-h-screen bg-[#050505] pt-28 pb-20 px-4">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-md rounded-2xl border border-[#8500FF]/40 bg-[#100818] p-6 sm:p-8 shadow-[0_24px_80px_rgba(133,0,255,0.28)]"
        >
          <div className="text-center">
            <CineSphereLogo size="md" />
            <h1 className="mt-4 text-2xl font-bold text-white">
              {authMode === 'signin' ? 'Sign In to CineSphere' : 'Create Your Account'}
            </h1>
            <p className="mt-1.5 text-xs sm:text-sm text-[#A6A0B0]">
              {authMode === 'signin'
                ? 'JWT-secured session — sync your watchlist and creator profile.'
                : 'Choose your plan and create a MongoDB-backed account.'}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-2 rounded-lg border border-white/10 bg-[#050505] p-1">
            <button
              type="button"
              onClick={() => {
                setAuthMode('signin');
                setAuthError('');
              }}
              className={`rounded-md py-2 text-xs font-semibold transition-colors cursor-pointer ${
                authMode === 'signin' ? 'bg-[#8500FF] text-white' : 'text-[#A6A0B0] hover:text-white'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthMode('signup');
                setAuthError('');
              }}
              className={`rounded-md py-2 text-xs font-semibold transition-colors cursor-pointer ${
                authMode === 'signup' ? 'bg-[#8500FF] text-white' : 'text-[#A6A0B0] hover:text-white'
              }`}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleAuthSubmit} className="mt-5 space-y-4">
            {authMode === 'signup' && (
              <div>
                <label className="block text-xs font-medium text-[#D6D1E0] mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Mercer"
                  className="w-full rounded-lg border border-white/15 bg-[#050505] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#8500FF] focus:outline-none"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-[#D6D1E0] mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-lg border border-white/15 bg-[#050505] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#8500FF] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#D6D1E0] mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                className="w-full rounded-lg border border-white/15 bg-[#050505] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#8500FF] focus:outline-none"
              />
            </div>

            {authMode === 'signup' && (
              <div>
                <label className="block text-xs font-medium text-[#D6D1E0] mb-1.5">
                  Membership Plan
                </label>
                <select
                  value={selectedPlan}
                  onChange={(e) => setSelectedPlan(e.target.value as UserProfile['plan'])}
                  className="w-full rounded-lg border border-white/15 bg-[#050505] px-3.5 py-2.5 text-sm text-white focus:border-[#8500FF] focus:outline-none"
                >
                  {PLANS.map((p) => (
                    <option key={p.name} value={p.name}>
                      {p.name} — {p.price}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {authError && (
              <p className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="btn-purple-primary w-full rounded-md py-2.5 text-sm font-semibold text-white cursor-pointer disabled:opacity-60"
            >
              {authLoading
                ? 'Authenticating...'
                : authMode === 'signin'
                ? 'Sign In'
                : 'Create Account'}
            </button>
          </form>

          <div className="mt-5 border-t border-white/10 pt-4 text-center space-y-2">
            <button
              type="button"
              disabled={authLoading}
              onClick={() => signInDemo()}
              className="text-xs font-medium text-[#C285FF] hover:underline cursor-pointer"
            >
              Continue with Instant Demo Member Profile →
            </button>
            <p className="text-[11px] text-[#A6A0B0]">
              Demo credentials: <span className="text-white/80">demo@cinesphere.tv</span> /{' '}
              <span className="text-white/80">cinesphere123</span>
            </p>
          </div>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#050505] pt-24 pb-20">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-10 space-y-8">
        {/* Profile Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#8500FF]/40 bg-[#100818] p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#8500FF] to-[#5C00B8] text-xl font-bold text-white shadow-[0_0_24px_rgba(133,0,255,0.5)]">
              {user.avatarInitials}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold text-white">{user.name}</h1>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#8500FF]/25 border border-[#8500FF]/50 px-2.5 py-0.5 text-[11px] font-semibold text-[#D6AEFF]">
                  <Crown className="h-3 w-3" />
                  {user.plan}
                </span>
              </div>
              <p className="text-sm text-[#A6A0B0]">{user.email}</p>
              <p className="mt-1 text-xs text-[#C285FF]">
                {wishlistIds.length} titles synced in Favorites
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={signOut}
            className="btn-glass-secondary inline-flex items-center gap-2 self-start sm:self-auto rounded-md px-4 py-2 text-xs font-semibold text-white cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out</span>
          </button>
        </div>

        {/* Subscription Plans */}
        <section className="rounded-2xl border border-white/10 bg-[#100818] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-[#C285FF]" />
              <h2 className="text-lg font-semibold text-white">Subscription Plan</h2>
            </div>
            <Link to="/plans" className="text-xs font-medium text-[#C285FF] hover:underline">
              Compare All Plans &amp; Annual Billing →
            </Link>
          </div>
          <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
            {PLANS.map((plan) => {
              const current = user.plan === plan.name;
              return (
                <div
                  key={plan.name}
                  className={`flex flex-col justify-between rounded-xl border p-5 transition-all ${
                    current
                      ? 'border-[#8500FF] bg-[#1a0b2e] shadow-[0_0_24px_rgba(133,0,255,0.28)]'
                      : 'border-white/10 bg-[#050505]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-bold text-white">{plan.name}</h3>
                      <span className="text-sm font-semibold text-[#C88BFF]">{plan.price}</span>
                    </div>
                    <ul className="mt-4 space-y-2">
                      {plan.perks.map((perk) => (
                        <li key={perk} className="flex items-center gap-2 text-xs text-[#B6B0C2]">
                          <Check className="h-3.5 w-3.5 text-[#8500FF] shrink-0" />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    disabled={current}
                    onClick={() => selectSubscriptionPlan(plan.name)}
                    className={`mt-5 w-full rounded-md py-2 text-xs font-semibold transition-all cursor-pointer ${
                      current
                        ? 'bg-[#8500FF]/30 text-[#D8B4FE] cursor-default'
                        : 'btn-purple-primary text-white'
                    }`}
                  >
                    {current ? 'Current Plan' : 'Switch to Plan'}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Fan Art Creator Studio */}
        <section className="rounded-2xl border border-white/10 bg-[#100818] p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <Palette className="h-5 w-5 text-[#C285FF]" />
              <div>
                <h2 className="text-lg font-semibold text-white">Fan Art Creator Profile</h2>
                <p className="text-xs text-[#A6A0B0]">
                  Publish posters and matte paintings directly to the CineSphere Community.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                updateUserProfile({
                  isCreatorProfile: !user.isCreatorProfile,
                  creatorHandle,
                  creatorBio,
                })
              }
              className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-xs font-semibold cursor-pointer ${
                user.isCreatorProfile
                  ? 'border border-[#8500FF] bg-[#8500FF]/25 text-white'
                  : 'btn-purple-primary text-white'
              }`}
            >
              {user.isCreatorProfile ? (
                <>
                  <UserCheck className="h-4 w-4 text-[#C285FF]" />
                  <span>Creator Mode Active</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  <span>Enable Creator Profile</span>
                </>
              )}
            </button>
          </div>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#D6D1E0] mb-1.5">
                Creator Handle
              </label>
              <input
                type="text"
                value={creatorHandle}
                onChange={(e) => setCreatorHandle(e.target.value)}
                className="w-full rounded-lg border border-white/15 bg-[#050505] px-3.5 py-2.5 text-sm text-white focus:border-[#8500FF] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#D6D1E0] mb-1.5">
                Portfolio Bio
              </label>
              <input
                type="text"
                value={creatorBio}
                onChange={(e) => setCreatorBio(e.target.value)}
                className="w-full rounded-lg border border-white/15 bg-[#050505] px-3.5 py-2.5 text-sm text-white focus:border-[#8500FF] focus:outline-none"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              updateUserProfile({
                creatorHandle,
                creatorBio,
              })
            }
            className="btn-glass-secondary mt-4 rounded-md px-4 py-2 text-xs font-medium text-white cursor-pointer"
          >
            Save Creator Details
          </button>
        </section>
      </div>
    </main>
  );
};
