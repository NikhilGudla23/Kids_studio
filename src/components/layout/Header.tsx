import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { STUDIO } from '../../data/studio';
import { BrandEmblemSvg } from '../ui/DecorativeSvg';
import { Button } from '../ui/Button';
import { track } from '../../lib/track';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/portfolio', label: 'Our Work' },
  { to: '/services', label: 'Services' },
  { to: '/packages', label: 'Packages' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const openBtnRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
        openBtnRef.current?.focus();
      }
      if (event.key === 'Tab' && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-base ease-studio ${
        scrolled
          ? 'bg-cream/95 backdrop-blur-sm border-b border-border shadow-soft'
          : 'bg-cream border-b border-transparent'
      }`}
    >
      <div className="container-studio h-[76px] flex items-center justify-between gap-4">
        {/* Emblem + live text lockup (Section 17.1) */}
        <Link
          to="/"
          className="inline-flex items-center gap-3 shrink-0 group"
          aria-label={`${STUDIO.displayName}, ${STUDIO.branchCity} — Home`}
        >
          <BrandEmblemSvg className="w-11 h-11 shrink-0 transition-transform duration-base ease-studio group-hover:scale-105" />
          <div className="flex flex-col leading-none">
            <span className="font-display font-bold text-xl text-cocoa tracking-tight">
              {STUDIO.wordmarkMain}
            </span>
            <span className="font-sans text-[10px] sm:text-[11px] font-semibold uppercase text-cocoa-soft tracking-brand mt-1">
              {STUDIO.wordmarkSub}
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `text-btn font-medium transition-colors duration-fast relative py-1 ${
                  isActive
                    ? 'text-coral-deep after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-coral-deep after:rounded-pill'
                    : 'text-cocoa hover:text-coral-deep'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <Button
            to="/book"
            onClick={() => track('book_click', { location: 'header' })}
          >
            Book Your Session
          </Button>
        </div>

        {/* Mobile menu trigger */}
        <button
          ref={openBtnRef}
          type="button"
          aria-label="Open menu"
          aria-expanded={drawerOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => setDrawerOpen(true)}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-pill border border-border bg-white text-cocoa"
        >
          <Menu className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Accessible mobile slide-in drawer */}
      {drawerOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-cocoa/35 backdrop-blur-[2px]"
          onClick={() => {
            setDrawerOpen(false);
            openBtnRef.current?.focus();
          }}
        >
          <div
            id="mobile-nav-drawer"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            onClick={(e) => e.stopPropagation()}
            className="absolute right-0 top-0 bottom-0 w-[min(86vw,340px)] bg-cream shadow-float flex flex-col justify-between p-6"
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-border">
                <div className="flex items-center gap-2.5">
                  <BrandEmblemSvg className="w-9 h-9" />
                  <div className="flex flex-col leading-none">
                    <span className="font-display font-bold text-lg text-cocoa">
                      {STUDIO.wordmarkMain}
                    </span>
                    <span className="font-sans text-[10px] font-semibold uppercase tracking-brand text-cocoa-soft mt-1">
                      {STUDIO.wordmarkSub}
                    </span>
                  </div>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  aria-label="Close menu"
                  onClick={() => {
                    setDrawerOpen(false);
                    openBtnRef.current?.focus();
                  }}
                  className="inline-flex items-center justify-center w-11 h-11 rounded-pill border border-border bg-white text-cocoa"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile navigation" className="flex flex-col gap-1 py-6">
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `px-4 py-3.5 rounded-md font-medium text-body transition-colors ${
                        isActive
                          ? 'bg-bg-soft text-coral-deep font-semibold'
                          : 'text-cocoa hover:bg-bg-soft'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            </div>

            <div className="pt-4 border-t border-border flex flex-col gap-3">
              <Button
                to="/book"
                className="w-full"
                onClick={() => track('book_click', { location: 'mobile_drawer' })}
              >
                Book Your Session
              </Button>
              <p className="text-caption text-cocoa-soft text-center">
                {STUDIO.branchShort} · {STUDIO.phoneDisplay}
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
