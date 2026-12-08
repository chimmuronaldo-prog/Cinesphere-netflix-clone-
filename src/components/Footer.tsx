import React from 'react';
import { Link } from 'react-router-dom';
import { CineSphereLogo } from './CineSphereLogo';
import { useApp } from '../context/useApp';

export const Footer: React.FC = () => {
  const { showToast } = useApp();

  const handleInfoLink = (label: string) => {
    showToast(`${label} — CineSphere Support & Info`);
  };

  return (
    <footer className="bg-[#050505] pt-14 pb-8 text-white">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12">
          {/* Left: Logo + Description + Social Icons */}
          <div className="lg:col-span-5 max-w-sm">
            <Link to="/" className="inline-block">
              <CineSphereLogo size="md" />
            </Link>
            <p className="mt-4 text-xs sm:text-sm leading-relaxed text-[#A6A0B0]">
              Dive into an endless realm of acclaimed movies, gripping series, and curated
              fan art experiences — streaming in breathtaking 4K HDR.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="#instagram"
                onClick={(e) => {
                  e.preventDefault();
                  handleInfoLink('CineSphere on Instagram');
                }}
                aria-label="CineSphere Instagram"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#050505] transition-transform hover:scale-110 hover:bg-[#C88BFF]"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="#twitter"
                onClick={(e) => {
                  e.preventDefault();
                  handleInfoLink('CineSphere on X / Twitter');
                }}
                aria-label="CineSphere Twitter"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#050505] transition-transform hover:scale-110 hover:bg-[#C88BFF]"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="#youtube"
                onClick={(e) => {
                  e.preventDefault();
                  handleInfoLink('CineSphere on YouTube');
                }}
                aria-label="CineSphere YouTube"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#050505] transition-transform hover:scale-110 hover:bg-[#C88BFF]"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 1 — Company */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">Company</h3>
            <ul className="mt-4 space-y-2.5 text-xs sm:text-sm text-[#A6A0B0]">
              {['About Us', 'Our Vision', 'Press', 'Leadership'].map((label) => (
                <li key={label}>
                  <Link
                    to="/community"
                    onClick={() => handleInfoLink(label)}
                    className="transition-colors hover:text-white"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2 — Help & Support */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">Help &amp; Support</h3>
            <ul className="mt-4 space-y-2.5 text-xs sm:text-sm text-[#A6A0B0]">
              <li>
                <Link to="/plans" className="transition-colors hover:text-white">
                  Plans &amp; Pricing
                </Link>
              </li>
              <li>
                <a href="/#faq" className="transition-colors hover:text-white">
                  Help Center
                </a>
              </li>
              <li>
                <a href="/#faq" className="transition-colors hover:text-white">
                  FAQs
                </a>
              </li>
              <li>
                <Link
                  to="/account"
                  onClick={() => handleInfoLink('24/7 Support Desk')}
                  className="transition-colors hover:text-white"
                >
                  Support
                </Link>
              </li>
              <li>
                <Link
                  to="/account"
                  onClick={() => handleInfoLink('Contact CineSphere')}
                  className="transition-colors hover:text-white"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 — Legal */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white">Legal</h3>
            <ul className="mt-4 space-y-2.5 text-xs sm:text-sm text-[#A6A0B0]">
              {[
                'Terms of Service',
                'Privacy Policy',
                'Cookie Preferences',
                'Accessibility',
              ].map((label) => (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => handleInfoLink(label)}
                    className="transition-colors hover:text-white cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Divider & Copyright */}
        <div className="border-t border-white/10 pt-6 text-center text-xs text-[#A6A0B0]">
          Copyright &copy; 2026 CineSphere. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
