import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Crown, ShieldCheck, Sparkles, Tv } from 'lucide-react';
import { api, type PlanDTO } from '../services/api';
import { useApp } from '../context/useApp';

const FALLBACK_PLANS: PlanDTO[] = [
  {
    id: 'plan-basic',
    name: 'CineBasic',
    priceMonthly: 8.99,
    priceAnnual: 89.99,
    resolution: '1080p Full HD',
    simultaneousStreams: 1,
    offlineDownloads: 15,
    creatorStudio: false,
    description: 'Essential ad-free streaming for solo movie nights across all devices.',
    features: [
      '1080p Full HD streaming',
      '1 simultaneous screen',
      '15 offline mobile downloads',
      'Full movie & series catalog',
      'Cancel anytime with zero fees',
    ],
  },
  {
    id: 'plan-plus',
    name: 'CinePlus 4K',
    priceMonthly: 15.99,
    priceAnnual: 159.99,
    resolution: '4K Ultra HD + Dolby Vision',
    simultaneousStreams: 4,
    offlineDownloads: 100,
    creatorStudio: false,
    badge: 'Most Popular',
    description: 'Reference-grade 4K HDR & Dolby Atmos built for multi-screen households.',
    features: [
      '4K Ultra HD + Dolby Vision & Atmos',
      '4 simultaneous streams & 5 profiles',
      '100 offline downloads across devices',
      'Personalized watchlists & premiere alerts',
      'Zero ads across the entire platform',
    ],
  },
  {
    id: 'plan-studio',
    name: 'CineSphere Studio',
    priceMonthly: 22.99,
    priceAnnual: 229.99,
    resolution: '4K Mastering + IMAX Enhanced',
    simultaneousStreams: 6,
    offlineDownloads: 250,
    creatorStudio: true,
    badge: 'Creators & Collectors',
    description: 'Unlock Fan Art Creator Profiles, early premiere screenings, and collector perks.',
    features: [
      'Everything in CinePlus 4K',
      'Verified Fan Art Creator Profile & showcase',
      'Early access to festival & premiere drops',
      '6 simultaneous streams & 250 downloads',
      'Director commentary & behind-the-scenes reels',
    ],
  },
];

export const Plans: React.FC = () => {
  const [plans, setPlans] = useState<PlanDTO[]>(FALLBACK_PLANS);
  const [billing, setBilling] = useState<'monthly' | 'annual'>('monthly');
  const [activating, setActivating] = useState<string | null>(null);
  const { user, selectSubscriptionPlan, showToast } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    api
      .getPlans()
      .then((res) => {
        if (active && res.plans?.length) setPlans(res.plans);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const handleSelectPlan = async (planName: PlanDTO['name']) => {
    if (!user) {
      showToast(`Sign in or create an account to activate ${planName}`);
      navigate(`/account?plan=${encodeURIComponent(planName)}`);
      return;
    }
    setActivating(planName);
    try {
      await selectSubscriptionPlan(planName);
    } finally {
      setActivating(null);
    }
  };

  return (
    <main className="min-h-screen bg-[#050505] pt-24 pb-20">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8500FF]/45 bg-[#8500FF]/15 px-3.5 py-1 text-xs font-semibold text-[#D6AEFF]">
            <Crown className="h-3.5 w-3.5" />
            Membership Tiers
          </span>
          <h1 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Choose Your CineSphere Plan
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#A6A0B0]">
            Stream in 4K Dolby Vision, download for offline flights, or unlock a verified Fan Art Creator Profile.
          </p>

          {/* Monthly / Annual Switch */}
          <div className="mt-7 inline-flex items-center rounded-full border border-white/15 bg-[#100818] p-1">
            <button
              type="button"
              onClick={() => setBilling('monthly')}
              className={`rounded-full px-5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                billing === 'monthly'
                  ? 'bg-[#8500FF] text-white shadow-[0_0_16px_rgba(133,0,255,0.5)]'
                  : 'text-[#A6A0B0] hover:text-white'
              }`}
            >
              Monthly Billing
            </button>
            <button
              type="button"
              onClick={() => setBilling('annual')}
              className={`rounded-full px-5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                billing === 'annual'
                  ? 'bg-[#8500FF] text-white shadow-[0_0_16px_rgba(133,0,255,0.5)]'
                  : 'text-[#A6A0B0] hover:text-white'
              }`}
            >
              Annual (Save 17%)
            </button>
          </div>
        </div>

        {/* Plan Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, idx) => {
            const isCurrent = user?.plan === plan.name;
            const isHighlighted = plan.name === 'CinePlus 4K';
            const price =
              billing === 'monthly' ? `$${plan.priceMonthly.toFixed(2)}` : `$${plan.priceAnnual.toFixed(2)}`;

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08 }}
                className={`relative flex flex-col justify-between rounded-2xl border p-6 sm:p-7 transition-all ${
                  isHighlighted || isCurrent
                    ? 'border-[#8500FF] bg-gradient-to-b from-[#1a0b2e] to-[#100818] shadow-[0_0_40px_rgba(133,0,255,0.28)]'
                    : 'border-white/12 bg-[#100818]'
                }`}
              >
                {plan.badge && (
                  <span className="absolute -top-3 left-6 inline-flex items-center gap-1 rounded-full bg-[#8500FF] px-3 py-1 text-[11px] font-semibold text-white shadow-[0_0_16px_rgba(133,0,255,0.7)]">
                    <Sparkles className="h-3 w-3" />
                    {plan.badge}
                  </span>
                )}

                <div>
                  <h2 className="text-xl font-bold text-white">{plan.name}</h2>
                  <p className="mt-1.5 text-xs text-[#A6A0B0] min-h-[36px]">{plan.description}</p>

                  <div className="mt-5 flex items-baseline gap-1.5">
                    <span className="text-3xl sm:text-4xl font-extrabold text-white">{price}</span>
                    <span className="text-xs text-[#A6A0B0]">
                      /{billing === 'monthly' ? 'month' : 'year'}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2 text-[11px]">
                    <span className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-[#D6D1E0]">
                      <Tv className="h-3 w-3 text-[#C285FF]" />
                      {plan.resolution}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-[#D6D1E0]">
                      <ShieldCheck className="h-3 w-3 text-[#C285FF]" />
                      {plan.simultaneousStreams} {plan.simultaneousStreams === 1 ? 'Stream' : 'Streams'}
                    </span>
                  </div>

                  <ul className="mt-6 space-y-3 border-t border-white/10 pt-5">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#D6D1E0]">
                        <Check className="h-4 w-4 shrink-0 text-[#8500FF] mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  disabled={isCurrent || activating === plan.name}
                  onClick={() => handleSelectPlan(plan.name)}
                  className={`mt-8 w-full rounded-md py-3 text-sm font-semibold transition-all cursor-pointer ${
                    isCurrent
                      ? 'border border-[#8500FF]/60 bg-[#8500FF]/25 text-[#D8B4FE] cursor-default'
                      : 'btn-purple-primary text-white'
                  }`}
                >
                  {isCurrent
                    ? 'Active Plan'
                    : activating === plan.name
                    ? 'Activating...'
                    : user
                    ? `Switch to ${plan.name}`
                    : `Get ${plan.name}`}
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </main>
  );
};
