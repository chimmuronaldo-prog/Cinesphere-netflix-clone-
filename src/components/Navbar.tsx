import React, { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Search, User, X } from 'lucide-react';
import { CineSphereLogo } from './CineSphereLogo';
import { useApp } from '../context/useApp';

const NAV_ITEMS = [
  { label: 'Upcoming', to: '/upcoming' },
  { label: 'Shows', to: '/shows' },
  { label: 'Movies', to: '/movies' },
  { label: 'Favorites', to: '/favorites' },
  { label: 'Community', to: '/community' },
  { label: 'Account', to: '/account' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openSearch, user, wishlistIds } = useApp();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearch();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [openSearch]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#050505]/85 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.65)]'
          : 'bg-gradient-to-b from-[#050505]/85 via-[#050505]/40 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 md:h-[72px] max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-12">
        {/* Left: Brand Logo */}
        <Link
          to="/"
          className="flex items-center focus:outline-none transition-transform duration-200 hover:scale-[1.02]"
        >
          <CineSphereLogo size="md" />
        </Link>

        {/* Center Navigation Links (Desktop) */}
        <nav className="hidden lg:flex items-center gap-7 xl:gap-9" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative py-1.5 text-sm font-medium tracking-wide transition-colors duration-200 flex items-center gap-1.5 ${
                  isActive ? 'text-white' : 'text-white/75 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {item.label === 'Favorites' && wishlistIds.length > 0 && (
                    <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#8500FF]/85 px-1 text-[10px] font-semibold text-white">
                      {wishlistIds.length}
                    </span>
                  )}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      className="absolute -bottom-0.5 left-0 right-0 h-[2px] rounded-full bg-gradient-to-r from-[#A94DFF] via-[#8500FF] to-[#5C00B8] shadow-[0_0_10px_rgba(133,0,255,0.8)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right: Search + User + Mobile Menu */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search movies and shows"
            title="Search (⌘K)"
            className="group flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/85 transition-all duration-200 hover:border-[#8500FF]/70 hover:bg-[#8500FF]/20 hover:text-white cursor-pointer"
          >
            <Search className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
          </button>

          {user && (
            <Link
              to="/account"
              title={user.name}
              className="hidden sm:flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#8500FF] to-[#5C00B8] text-xs font-bold text-white ring-2 ring-[#8500FF]/40 transition-transform hover:scale-105"
            >
              {user.avatarInitials}
            </Link>
          )}

          {!user && (
            <Link
              to="/account"
              aria-label="Sign In"
              className="hidden sm:flex lg:hidden h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 hover:border-[#8500FF]/60 hover:text-white"
            >
              <User className="h-4 w-4" />
            </Link>
          )}

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="flex lg:hidden h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/5 text-white transition-colors hover:border-[#8500FF]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden border-t border-white/10 bg-[#0b0611]/95 backdrop-blur-xl"
          >
            <nav className="flex flex-col px-5 py-4 gap-1.5">
              <NavLink
                to="/"
                onClick={closeMobile}
                className={({ isActive }) =>
                  `rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#8500FF]/25 text-white border border-[#8500FF]/40'
                      : 'text-white/80 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                Home
              </NavLink>
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={closeMobile}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#8500FF]/25 text-white border border-[#8500FF]/40'
                        : 'text-white/80 hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  {item.label === 'Favorites' && wishlistIds.length > 0 && (
                    <span className="rounded-full bg-[#8500FF] px-2 py-0.5 text-xs font-semibold">
                      {wishlistIds.length}
                    </span>
                  )}
                </NavLink>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
