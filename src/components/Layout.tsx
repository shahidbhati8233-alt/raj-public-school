import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { PageRoute, SCHOOL_INFO } from '../data/schoolData';

interface LayoutProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  children: ReactNode;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'teachers', label: 'Teachers' },
  { id: 'events', label: 'Events' },
  { id: 'admission', label: 'Admission' },
  { id: 'contact', label: 'Contact' },
];

export function Layout({ currentPage, onNavigate, children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });

  useEffect(() => {
    let ticking = false;
    const updateHeader = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const nextScrolled = window.scrollY > 40;
        setScrolled((current) => current === nextScrolled ? current : nextScrolled);
        ticking = false;
      });
    };
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
    return () => window.removeEventListener('scroll', updateHeader);
  }, []);

  useLayoutEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const updateIndicator = () => {
      const activeLink = nav.querySelector<HTMLElement>('[aria-current="page"]');
      if (!activeLink) return;
      setIndicator({
        left: activeLink.offsetLeft,
        width: activeLink.offsetWidth,
        ready: true,
      });
    };

    updateIndicator();
    const resizeObserver = 'ResizeObserver' in window ? new ResizeObserver(updateIndicator) : null;
    resizeObserver?.observe(nav);
    window.addEventListener('resize', updateIndicator);
    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener('resize', updateIndicator);
    };
  }, [currentPage]);

  const handleNavClick = (page: PageRoute, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body antialiased overflow-x-clip">
      {/* Top Announcement Bar */}
      <div className="bg-accent text-on-accent border-b border-primary/10">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg py-gutter-sm flex items-center justify-between gap-gutter-sm md:gap-gutter-md">
          <div className="flex items-center gap-gutter-md md:gap-gutter-xl">
            <span className="inline-flex items-center gap-gutter-xs md:gap-gutter-sm font-label text-label-sm md:text-label-md whitespace-nowrap">
              <span className="material-symbols-outlined text-body-sm md:text-body-md" aria-hidden="true">
                campaign
              </span>
              Admissions Open 2027–28
            </span>
            <a
              href={`mailto:${SCHOOL_INFO.email}`}
              className="hidden sm:inline-flex items-center gap-gutter-sm font-label text-label-md hover:underline whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                mail
              </span>
              {SCHOOL_INFO.email}
            </a>
          </div>
          <div className="flex items-center gap-gutter-sm md:gap-gutter-md">
            <span className="hidden md:inline font-label text-label-md whitespace-nowrap">Follow Us —</span>
            <div className="flex items-center gap-gutter-xs md:gap-gutter-sm">
              <a
                href="#facebook"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('contact');
                }}
                aria-label="Facebook"
                className="inline-flex items-center justify-center w-6 h-6 md:w-7 md:h-7 rounded-full text-on-accent hover:bg-primary/10 transition-colors duration-state-change"
              >
                <svg className="w-3.5 h-3.5 md:w-4 md:h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>
              <a
                href="#instagram"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('contact');
                }}
                aria-label="Instagram"
                className="inline-flex items-center justify-center w-6 h-6 md:w-7 md:h-7 rounded-full text-on-accent hover:bg-primary/10 transition-colors duration-state-change"
              >
                <svg className="w-3.5 h-3.5 md:w-4 md:h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                </svg>
              </a>
              <a
                href="#youtube"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('contact');
                }}
                aria-label="YouTube"
                className="inline-flex items-center justify-center w-6 h-6 md:w-7 md:h-7 rounded-full text-on-accent hover:bg-primary/10 transition-colors duration-state-change"
              >
                <svg className="w-3.5 h-3.5 md:w-4 md:h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M21.58 7.19c-.23-.86-.91-1.54-1.77-1.77C18.25 5 12 5 12 5s-6.25 0-7.81.42c-.86.23-1.54.91-1.77 1.77C2 8.75 2 12 2 12s0 3.25.42 4.81c.23.86.91 1.54 1.77 1.77C5.75 19 12 19 12 19s6.25 0 7.81-.42c.86-.23 1.54-.91 1.77-1.77C22 15.25 22 12 22 12s0-3.25-.42-4.81zM10 15V9l5.2 3-5.2 3z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Main Navigation Header */}
      <header
        data-scrolled={scrolled}
        className="header-glass sticky top-0 z-40 bg-primary text-on-primary border-b border-on-primary/10"
      >
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md md:gap-gutter-lg">
          {/* RPS Emblem + Wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-gutter-sm text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm shrink-0"
          >
            <div
              className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-accent text-on-accent flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <svg
                className="w-5 h-5 md:w-6 md:h-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 3L4 7v5c0 5.25 3.4 9.74 8 11 4.6-1.26 8-5.75 8-11V7l-8-4z" />
                <path d="M9 12l2 2 4-4" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-headline text-label-lg md:text-title-md text-on-primary leading-none whitespace-nowrap">
                Raj Public School
              </span>
              <span className="font-label text-label-sm text-accent tracking-wider uppercase whitespace-nowrap">
                <span className="md:hidden">RPS</span>
                <span className="hidden md:inline">RPS • Campus</span>
              </span>
            </div>
          </button>

          {/* Desktop Center Navigation */}
          <nav
            ref={navRef}
            aria-label="Primary Navigation"
            className="desktop-nav hidden lg:flex items-center gap-gutter-xl"
          >
            <span
              aria-hidden="true"
              className={`nav-active-indicator ${indicator.ready ? 'is-ready' : ''}`}
              style={{ width: indicator.width, transform: `translateX(${indicator.left}px)` }}
            />
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`nav-link relative font-label text-label-lg whitespace-nowrap shrink-0 py-gutter-xs transition-colors duration-state-change ${
                    isActive ? 'text-accent' : 'text-on-primary/90 hover:text-accent'
                  }`}
                >
                  {item.label}
                  <span aria-hidden="true" className="nav-link-underline" />
                </button>
              );
            })}
          </nav>

          {/* Desktop & Mobile Right CTA */}
          <div className="flex items-center gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={() =>
                handleNavClick('admission', currentPage === 'admission' ? 'enquiry-form' : undefined)
              }
              className="premium-cta hidden md:inline-flex items-center gap-gutter-sm bg-accent text-on-accent font-label text-label-lg pl-gutter-lg pr-gutter-sm py-gutter-sm rounded-full transition-colors duration-state-change ease-state-change hover:bg-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-primary whitespace-nowrap shrink-0"
            >
              <span>Apply Now</span>
              <span
                className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-on-primary"
                aria-hidden="true"
              >
                <span className="material-symbols-outlined text-body-md cta-arrow">keyboard_double_arrow_right</span>
              </span>
            </button>

            {/* Mobile Apply Now */}
            <button
              type="button"
              onClick={() => handleNavClick('admission', 'enquiry-form')}
              className="premium-cta md:hidden inline-flex items-center gap-gutter-xs bg-accent text-on-accent font-label text-label-sm px-gutter-md py-gutter-sm rounded-full whitespace-nowrap shrink-0"
            >
              <span>Apply Now</span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary-container text-on-primary"
            >
              <span className={`hamburger-icon ${mobileMenuOpen ? 'is-open' : ''}`} aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>

        {/* Collapsible Mobile Menu */}
        <nav
          aria-label="Mobile Navigation"
          aria-hidden={!mobileMenuOpen}
          inert={!mobileMenuOpen}
          data-open={mobileMenuOpen}
          className="mobile-menu lg:hidden bg-primary-container border-t border-on-primary/10 px-gutter-md py-gutter-md flex flex-col gap-gutter-sm"
        >
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`mobile-nav-link text-left font-label text-label-lg py-gutter-xs ${
                    isActive ? 'text-accent' : 'text-on-primary hover:text-accent'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
        </nav>
      </header>

      {/* Page Content */}
      <main className="flex-1">{children}</main>

      {/* Deep Forest Teal Footer */}
      <footer className="bg-primary text-on-primary border-t border-on-primary/15 pt-section-sm md:pt-section-lg pb-24 md:pb-gutter-xl">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl pb-section-sm">
            {/* Column 1 */}
            <div className="md:col-span-4 flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <div
                  className="w-10 h-10 rounded-full bg-accent text-on-accent flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <svg
                    className="w-6 h-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 3L4 7v5c0 5.25 3.4 9.74 8 11 4.6-1.26 8-5.75 8-11V7l-8-4z" />
                    <path d="M9 12l2 2 4-4" />
                  </svg>
                </div>
                <span className="font-headline text-title-lg text-on-primary">{SCHOOL_INFO.name}</span>
              </div>
              <p className="font-body text-body-sm text-on-primary-container max-w-xs">
                Inspiring young minds through quality education, strong values, and holistic student development.
              </p>
            </div>

            {/* Column 2 */}
            <div className="md:col-span-2 flex flex-col gap-gutter-sm">
              <h3 className="font-headline text-title-md text-on-primary mb-gutter-xs">School</h3>
              {(['home', 'about', 'teachers', 'events'] as PageRoute[]).map((pageId) => {
                const label = NAV_ITEMS.find((n) => n.id === pageId)?.label;
                return (
                  <button
                    key={pageId}
                    type="button"
                    onClick={() => handleNavClick(pageId)}
                    className={`text-left font-body text-body-sm ${
                      currentPage === pageId
                        ? 'text-accent'
                        : 'text-on-primary-container hover:text-accent'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            {/* Column 3 */}
            <div className="md:col-span-3 flex flex-col gap-gutter-sm">
              <h3 className="font-headline text-title-md text-on-primary mb-gutter-xs">Admissions</h3>
              <button
                type="button"
                onClick={() => handleNavClick('admission')}
                className={`text-left font-body text-body-sm ${
                  currentPage === 'admission'
                    ? 'text-accent'
                    : 'text-on-primary-container hover:text-accent'
                }`}
              >
                Admission
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('contact')}
                className={`text-left font-body text-body-sm ${
                  currentPage === 'contact'
                    ? 'text-accent'
                    : 'text-on-primary-container hover:text-accent'
                }`}
              >
                Contact
              </button>
              <a
                href={SCHOOL_INFO.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-body-sm text-accent hover:underline"
              >
                WhatsApp Enquiry
              </a>
            </div>

            {/* Column 4 */}
            <div className="md:col-span-3 flex flex-col gap-gutter-sm">
              <h3 className="font-headline text-title-md text-on-primary mb-gutter-xs">Contact Info</h3>
              <p className="font-body text-body-sm text-on-primary-container">{SCHOOL_INFO.address}</p>
              <a
                href={SCHOOL_INFO.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-body-sm text-on-primary-container tabular-nums hover:text-accent"
              >
                WhatsApp: {SCHOOL_INFO.whatsappDisplay}
              </a>
              <a
                href={`mailto:${SCHOOL_INFO.email}`}
                className="font-body text-body-sm text-on-primary-container hover:text-accent break-all"
              >
                {SCHOOL_INFO.email}
              </a>
              <div className="flex items-center gap-gutter-sm pt-gutter-xs">
                <a
                  href="#facebook"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('contact');
                  }}
                  aria-label="Facebook"
                  className="w-8 h-8 rounded-full bg-primary-container text-on-primary flex items-center justify-center hover:bg-accent hover:text-on-accent transition-colors duration-state-change"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                  </svg>
                </a>
                <a
                  href="#instagram"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('contact');
                  }}
                  aria-label="Instagram"
                  className="w-8 h-8 rounded-full bg-primary-container text-on-primary flex items-center justify-center hover:bg-accent hover:text-on-accent transition-colors duration-state-change"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                  </svg>
                </a>
                <a
                  href="#youtube"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('contact');
                  }}
                  aria-label="YouTube"
                  className="w-8 h-8 rounded-full bg-primary-container text-on-primary flex items-center justify-center hover:bg-accent hover:text-on-accent transition-colors duration-state-change"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M21.58 7.19c-.23-.86-.91-1.54-1.77-1.77C18.25 5 12 5 12 5s-6.25 0-7.81.42c-.86.23-1.54.91-1.77 1.77C2 8.75 2 12 2 12s0 3.25.42 4.81c.23.86.91 1.54 1.77 1.77C5.75 19 12 19 12 19s6.25 0 7.81-.42c.86-.23 1.54-.91 1.77-1.77C22 15.25 22 12 22 12s0-3.25-.42-4.81zM10 15V9l5.2 3-5.2 3z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-on-primary/15 pt-gutter-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-sm">
            <p className="font-body text-body-sm text-on-primary-container">
              © 2026 Raj Public School (RPS). All rights reserved.
            </p>
            <div className="flex flex-col sm:items-end gap-gutter-xs">
              <p className="font-body text-body-sm text-on-primary-container">{SCHOOL_INFO.tagline}</p>
              <p className="text-[11px] leading-4 text-on-primary-container/75 transition-colors hover:text-accent">
                Designed &amp; Developed by Shahid Khan
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Enquiry Button */}
      <a
        href={SCHOOL_INFO.whatsappBaseUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire on WhatsApp"
        data-tooltip="Chat with us"
        className="floating-whatsapp inline-flex items-center gap-gutter-sm bg-accent text-on-accent font-label text-label-md px-gutter-md py-gutter-sm rounded-full border border-primary/20 shadow-lg"
      >
        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
          chat
        </span>
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
