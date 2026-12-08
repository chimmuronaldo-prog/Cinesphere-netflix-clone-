import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { useApp } from '../context/useApp';
import { MediaImage } from './MediaImage';

export const SubscriptionBanner: React.FC = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const { subscribedEmail, subscribeEmail } = useApp();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!isValid) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    subscribeEmail(trimmed);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      aria-label="Subscription Call to Action"
      className="relative w-full overflow-hidden border-y border-white/10 bg-[#100818] py-16 sm:py-20"
    >
      {/* Ensemble Cinematic Background Image */}
      <MediaImage
        src="https://image.tmdb.org/t/p/original/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg"
        alt="CineSphere Cinema Membership"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-45"
      />

      {/* Rich Purple Gradient Overlay matching reference */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(135deg, rgba(92,0,184,0.78) 0%, rgba(16,8,24,0.85) 55%, rgba(133,0,255,0.68) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-3xl px-4 text-center">
        <h2 className="text-lg sm:text-2xl md:text-[26px] font-semibold leading-snug text-white">
          Join Now with your Email Address and Choose your plan to get started.
        </h2>

        {subscribedEmail ? (
          <div className="mt-6 inline-flex flex-col sm:flex-row items-center gap-3 rounded-xl border border-[#C285FF]/40 bg-[#050505]/70 px-6 py-4 backdrop-blur-md">
            <CheckCircle2 className="h-5 w-5 text-[#C285FF] shrink-0" />
            <p className="text-sm text-white">
              Welcome pass reserved for <span className="font-semibold">{subscribedEmail}</span>.
            </p>
            <button
              type="button"
              onClick={() => navigate('/plans')}
              className="btn-purple-primary inline-flex items-center gap-1.5 rounded-md px-4 py-1.5 text-xs font-semibold text-white cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Choose Plan</span>
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mx-auto mt-6 flex max-w-xl flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError('');
              }}
              placeholder="Email Address"
              aria-label="Email Address"
              className="h-11 flex-1 rounded-md border border-white/25 bg-[#050505]/65 px-4 text-sm text-white placeholder:text-[#B4AEC2] backdrop-blur-md focus:border-[#A94DFF] focus:outline-none focus:ring-2 focus:ring-[#8500FF]/40"
            />
            <button
              type="submit"
              className="btn-purple-primary h-11 shrink-0 rounded-md px-7 text-sm font-semibold text-white cursor-pointer"
            >
              Get Started
            </button>
          </form>
        )}

        {error && <p className="mt-2.5 text-xs font-medium text-rose-300">{error}</p>}
      </div>
    </motion.section>
  );
};
