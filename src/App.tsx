/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Layout } from './components/Layout';
import { PageRoute } from './data/schoolData';

const HomePage = lazy(() => import('./pages/HomePage').then((module) => ({ default: module.HomePage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((module) => ({ default: module.AboutPage })));
const TeachersPage = lazy(() => import('./pages/TeachersPage').then((module) => ({ default: module.TeachersPage })));
const EventsPage = lazy(() => import('./pages/EventsPage').then((module) => ({ default: module.EventsPage })));
const AdmissionPage = lazy(() => import('./pages/AdmissionPage').then((module) => ({ default: module.AdmissionPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((module) => ({ default: module.ContactPage })));

const PAGE_TITLES: Record<PageRoute, string> = {
  home: 'RPS — Raj Public School | Shaping Minds, Building a Brighter Future',
  about: 'About Us — RPS | Raj Public School',
  teachers: 'Teachers & Faculty — RPS | Raj Public School',
  events: 'Events & Photo Gallery — RPS | Raj Public School',
  admission: 'Admission — RPS | Raj Public School',
  contact: 'Contact Us — RPS | Raj Public School',
};

function PageTransition({ children }: { children: ReactNode }) {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = pageRef.current;
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const targets = Array.from(root.querySelectorAll<HTMLElement>('section, article, [data-reveal]'))
      .filter((target) => !target.matches('section:first-child'));

    if (!('IntersectionObserver' in window)) {
      targets.forEach((target) => target.classList.add('is-visible'));
      return;
    }

    let observer: IntersectionObserver;
    try {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && entry.intersectionRatio >= 0.12) {
              entry.target.classList.add('is-visible');
              return;
            }

            const bounds = entry.boundingClientRect;
            const viewport = entry.rootBounds;
            if (
              !entry.isIntersecting &&
              viewport &&
              (bounds.bottom <= viewport.top ||
                bounds.top >= viewport.bottom ||
                bounds.right <= viewport.left ||
                bounds.left >= viewport.right)
            ) {
              entry.target.classList.remove('is-visible');
            }
          });
        },
        { threshold: [0, 0.12] }
      );
    } catch {
      targets.forEach((target) => target.classList.add('is-visible'));
      return;
    }

    const variants = ['up', 'left', 'fade', 'right', 'scale'];
    targets.forEach((target, index) => {
      const siblingIndex = target.tagName === 'ARTICLE'
        ? Array.prototype.indexOf.call(target.parentElement?.children ?? [], target)
        : index;
      target.dataset.reveal ??= target.tagName === 'ARTICLE'
        ? (siblingIndex % 3 === 1 ? 'scale' : 'up')
        : variants[index % variants.length];
      target.style.setProperty('--reveal-delay', `${Math.min(siblingIndex, 4) * 90}ms`);
      target.classList.add('reveal-ready');
      observer.observe(target);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={pageRef} className="page-transition">
      {children}
    </div>
  );
}

function getInitialRoute(): PageRoute {
  const hash = window.location.hash.replace('#', '').split('/')[0] as PageRoute;
  if (['home', 'about', 'teachers', 'events', 'admission', 'contact'].includes(hash)) {
    return hash;
  }
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getInitialRoute);

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
  }, [currentPage]);

  useEffect(() => {
    const onHashChange = () => {
      const next = getInitialRoute();
      setCurrentPage(next);
    };
    window.addEventListener('popstate', onHashChange);
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.removeEventListener('popstate', onHashChange);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, []);

  const handleNavigate = (page: PageRoute, sectionId?: string) => {
    setCurrentPage(page);
    window.history.pushState(null, '', `#${page}${sectionId ? `/${sectionId}` : ''}`);

    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <Layout currentPage={currentPage} onNavigate={handleNavigate}>
      <Suspense fallback={<div className="min-h-[40vh]" aria-label="Loading page" />}>
        <PageTransition key={currentPage}>
          {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
          {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
          {currentPage === 'teachers' && <TeachersPage onNavigate={handleNavigate} />}
          {currentPage === 'events' && <EventsPage onNavigate={handleNavigate} />}
          {currentPage === 'admission' && <AdmissionPage onNavigate={handleNavigate} />}
          {currentPage === 'contact' && <ContactPage onNavigate={handleNavigate} />}
        </PageTransition>
      </Suspense>
    </Layout>
  );
}
