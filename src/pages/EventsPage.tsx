import { useEffect, useMemo, useRef, useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import {
  EVENTS_LIST,
  GALLERY_ITEMS,
  IMAGES,
  PageRoute,
  SCHOOL_INFO,
  SchoolEvent,
} from '../data/schoolData';

interface EventsPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const EVENT_CATEGORIES = [
  'All',
  'Academic',
  'Sports',
  'Cultural',
  'Celebrations',
  'Competitions',
  'Workshops',
] as const;

export function EventsPage({ onNavigate }: EventsPageProps) {
  const [activeCategory, setActiveCategory] = useState<(typeof EVENT_CATEGORIES)[number]>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEvent, setSelectedEvent] = useState<SchoolEvent | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const closeTimer = useRef<number | null>(null);

  const closeDialog = (selector: string, close: () => void) => {
    const dialog = document.querySelector<HTMLElement>(selector);
    if (!dialog) {
      close();
      return;
    }
    dialog.classList.add('is-closing');
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(close, 180);
  };

  const closeEventModal = () =>
    closeDialog('[aria-labelledby="event-modal-title"]', () => setSelectedEvent(null));
  const closeGallery = () =>
    closeDialog('[aria-label="Photo gallery lightbox"]', () => setLightboxIndex(null));

  const filteredEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return EVENTS_LIST.filter((ev) => {
      const matchesCat = activeCategory === 'All' || ev.cat === activeCategory;
      const matchesQ =
        !q || ev.title.toLowerCase().includes(q) || ev.cat.toLowerCase().includes(q);
      return matchesCat && matchesQ;
    });
  }, [activeCategory, searchQuery]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (selectedEvent && e.key === 'Escape') {
        closeEventModal();
      }
      if (lightboxIndex !== null) {
        if (e.key === 'Escape') closeGallery();
        if (e.key === 'ArrowLeft') {
          setLightboxIndex((prev) =>
            prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
          );
        }
        if (e.key === 'ArrowRight') {
          setLightboxIndex((prev) =>
            prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
          );
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    };
  }, [selectedEvent, lightboxIndex]);

  return (
    <>
      {/* Events Page Hero */}
      <section className="relative bg-primary text-on-primary overflow-hidden">
        <div className="md:hidden relative h-60 w-full">
          <SafeImage
            src={IMAGES.eventHeroCelebration}
            alt="Indian school students celebrating a cultural event at Raj Public School"
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 hero-scrim-mobile" />
        </div>
        <div className="hidden md:block absolute inset-0">
          <SafeImage
            src={IMAGES.eventHeroCelebration}
            alt="Indian school students celebrating a cultural event at Raj Public School"
            loading="eager"
            className="w-full h-full object-cover object-right"
          />
          <div className="absolute inset-0 hero-scrim" />
        </div>

        <div className="relative max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg min-h-[320px] md:min-h-[420px] py-section-sm flex items-center -mt-gutter-xl md:mt-0">
          <div className="max-w-2xl flex flex-col items-start gap-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <nav
                aria-label="Breadcrumb"
                className="inline-flex items-center gap-gutter-sm bg-primary-container border border-on-primary/20 px-gutter-md py-gutter-xs rounded-full"
              >
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="font-label text-label-sm text-on-primary-container hover:text-accent"
                >
                  Home
                </button>
                <span className="font-label text-label-sm text-on-primary-container" aria-hidden="true">
                  /
                </span>
                <span className="font-label text-label-sm text-accent">Events</span>
              </nav>
              <span className="font-label text-label-md text-on-primary-container">Life at RPS</span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary text-balance">
              Beyond Classrooms. <span className="text-accent">Creating Memories.</span>
            </h1>

            <p className="font-body text-body-md md:text-body-lg text-on-primary-container max-w-xl text-pretty">
              Explore the moments, celebrations, achievements, and experiences that make life at Raj
              Public School truly special.
            </p>

            <a
              href="#event-directory"
              className="inline-flex items-center gap-gutter-sm bg-accent text-on-accent font-label text-label-lg pl-gutter-lg pr-gutter-sm py-gutter-sm rounded-full hover:bg-accent-soft transition-colors duration-state-change"
            >
              <span>Explore Events</span>
              <span
                className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-on-primary"
                aria-hidden="true"
              >
                <span className="material-symbols-outlined text-body-md">
                  keyboard_double_arrow_right
                </span>
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Featured Event */}
      <section className="bg-surface-warm text-on-surface py-section-sm md:py-section-lg">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg">
          <div className="flex flex-col gap-gutter-sm mb-gutter-xl md:mb-section-sm max-w-2xl">
            <div className="inline-flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                auto_awesome
              </span>
              <span className="font-label text-label-md text-on-surface-variant">
                Event Spotlight • Illustrative Sample
              </span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Celebrating talent, creativity and togetherness.
            </h2>
          </div>

          <article className="relative bg-surface rounded-lg overflow-hidden border border-outline-variant/40 grid grid-cols-1 md:grid-cols-12 items-stretch">
            <div className="md:col-span-6 relative">
              <SafeImage
                src={IMAGES.eventAnnualDay}
                alt="Annual Day Celebration sample event"
                className="w-full h-64 md:h-full md:min-h-[360px] object-cover"
              />
              <span className="absolute top-4 left-4 bg-accent text-on-accent font-label text-label-sm px-gutter-md py-gutter-xs rounded-full">
                Featured Sample Event
              </span>
            </div>
            <div className="md:col-span-6 p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg relative">
              <svg
                className="hidden md:block absolute -right-10 -bottom-10 w-44 h-44 text-accent/25 pointer-events-none"
                viewBox="0 0 200 200"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="100" cy="100" r="80" stroke="currentColor" strokeWidth="2" />
              </svg>
              <div className="flex flex-col gap-gutter-md relative">
                <div className="flex flex-wrap items-center gap-gutter-md">
                  <span className="bg-surface-warm text-on-surface font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full">
                    Celebrations
                  </span>
                  <span className="font-label text-label-sm text-on-surface-variant">
                    Sample Date Placeholder
                  </span>
                </div>
                <h3 className="font-headline text-headline-sm md:text-headline-md text-on-surface">
                  Annual Day Celebration
                </h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  An evening of music, theatre, classical and folk dance, and student recognition
                  bringing parents, teachers, and learners together on stage.
                </p>
                <div className="flex flex-wrap items-center gap-gutter-md md:gap-gutter-lg pt-gutter-xs text-on-surface-variant">
                  <span className="inline-flex items-center gap-gutter-xs font-label text-label-md">
                    <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                      calendar_today
                    </span>
                    Sample Academic Calendar
                  </span>
                  <span className="inline-flex items-center gap-gutter-xs font-label text-label-md">
                    <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                      location_on
                    </span>
                    School Auditorium (Placeholder)
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedEvent(EVENTS_LIST[0])}
                className="self-start inline-flex items-center gap-gutter-sm bg-accent text-on-accent font-label text-label-lg pl-gutter-lg pr-gutter-sm py-gutter-sm rounded-full hover:bg-accent-soft transition-colors duration-state-change relative"
              >
                <span>Explore Event</span>
                <span
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-on-primary"
                  aria-hidden="true"
                >
                  <span className="material-symbols-outlined text-body-md">
                    keyboard_double_arrow_right
                  </span>
                </span>
              </button>
            </div>
          </article>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="bg-surface text-on-surface py-section-sm md:py-section-lg">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg">
          <div className="flex items-end justify-between gap-gutter-xl mb-gutter-xl md:mb-section-sm">
            <div className="flex flex-col gap-gutter-sm">
              <div className="inline-flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                  calendar_month
                </span>
                <span className="font-label text-label-md text-on-surface-variant">
                  Mark Your Calendar • Sample Schedule
                </span>
              </div>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Exciting moments ahead.
              </h2>
            </div>
          </div>

          <div className="flex flex-col gap-gutter-md">
            {/* Card 1: White */}
            <article className="bg-surface rounded-lg p-gutter-lg border border-outline-variant/50 flex flex-col md:flex-row md:items-center justify-between gap-gutter-md md:gap-gutter-xl">
              <div className="flex flex-col sm:flex-row sm:items-center gap-gutter-md md:gap-gutter-xl">
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-lg bg-surface-warm flex flex-col items-center justify-center shrink-0">
                  <span className="font-headline text-title-lg text-primary">TBD</span>
                  <span className="font-label text-label-sm text-on-surface-variant">Sample Date</span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <div className="flex flex-wrap items-center gap-gutter-sm">
                    <span className="bg-accent text-on-accent font-label text-label-sm px-gutter-sm py-0.5 rounded-full">
                      Sports
                    </span>
                    <span className="font-label text-label-sm text-on-surface-variant">
                      Time &amp; Venue Placeholder
                    </span>
                  </div>
                  <h3 className="font-headline text-title-lg text-on-surface">Annual Sports Meet</h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Track events, team relays, and march-past celebrating student fitness and
                    teamwork.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedEvent(EVENTS_LIST[1])}
                className="self-start md:self-auto shrink-0 inline-flex items-center gap-gutter-sm bg-surface-warm text-on-surface font-label text-label-md pl-gutter-md pr-gutter-sm py-gutter-sm rounded-full hover:bg-surface-container"
              >
                <span>View Details</span>
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </article>

            {/* Card 2: Warm Cream */}
            <article className="bg-surface-warm rounded-lg p-gutter-lg border border-outline-variant/40 flex flex-col md:flex-row md:items-center justify-between gap-gutter-md md:gap-gutter-xl">
              <div className="flex flex-col sm:flex-row sm:items-center gap-gutter-md md:gap-gutter-xl">
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-lg bg-surface flex flex-col items-center justify-center shrink-0">
                  <span className="font-headline text-title-lg text-primary">TBD</span>
                  <span className="font-label text-label-sm text-on-surface-variant">Sample Date</span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <div className="flex flex-wrap items-center gap-gutter-sm">
                    <span className="bg-primary text-on-primary font-label text-label-sm px-gutter-sm py-0.5 rounded-full">
                      Academic
                    </span>
                    <span className="font-label text-label-sm text-on-surface-variant">
                      Time &amp; Venue Placeholder
                    </span>
                  </div>
                  <h3 className="font-headline text-title-lg text-on-surface">Science Exhibition</h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Student-built working models, environmental displays, and hands-on
                    demonstrations.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedEvent(EVENTS_LIST[3])}
                className="self-start md:self-auto shrink-0 inline-flex items-center gap-gutter-sm bg-surface text-on-surface font-label text-label-md pl-gutter-md pr-gutter-sm py-gutter-sm rounded-full hover:bg-surface-container-low"
              >
                <span>View Details</span>
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </article>

            {/* Card 3: Lime Green */}
            <article className="bg-accent text-on-accent rounded-lg p-gutter-lg flex flex-col md:flex-row md:items-center justify-between gap-gutter-md md:gap-gutter-xl">
              <div className="flex flex-col sm:flex-row sm:items-center gap-gutter-md md:gap-gutter-xl">
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-lg bg-primary text-on-primary flex flex-col items-center justify-center shrink-0">
                  <span className="font-headline text-title-lg text-accent">TBD</span>
                  <span className="font-label text-label-sm text-on-primary-container">
                    Sample Date
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <div className="flex flex-wrap items-center gap-gutter-sm">
                    <span className="bg-primary text-on-primary font-label text-label-sm px-gutter-sm py-0.5 rounded-full">
                      Cultural
                    </span>
                    <span className="font-label text-label-sm text-on-accent/85">
                      Time &amp; Venue Placeholder
                    </span>
                  </div>
                  <h3 className="font-headline text-title-lg text-on-accent">
                    Cultural Celebration
                  </h3>
                  <p className="font-body text-body-sm text-on-accent/90">
                    Traditional music, regional folk performances, and heritage showcases by
                    students.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedEvent(EVENTS_LIST[7])}
                className="self-start md:self-auto shrink-0 inline-flex items-center gap-gutter-sm bg-primary text-on-primary font-label text-label-md pl-gutter-md pr-gutter-sm py-gutter-sm rounded-full hover:bg-primary-container"
              >
                <span>View Details</span>
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </article>
          </div>
        </div>
      </section>

      {/* All School Events Directory */}
      <section id="event-directory" className="bg-surface-warm text-on-surface py-section-sm md:py-section-lg">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md md:gap-gutter-xl mb-gutter-xl">
            <div className="flex flex-col gap-gutter-sm">
              <div className="inline-flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                  event_note
                </span>
                <span className="font-label text-label-md text-on-surface-variant">
                  Explore School Life • Sample Events
                </span>
              </div>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Every experience tells a story.
              </h2>
            </div>

            <div className="relative w-full md:w-72">
              <span
                className="material-symbols-outlined text-title-md text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search events..."
                aria-label="Search events"
                className="w-full bg-surface border border-outline-variant/50 rounded-full pl-10 pr-gutter-md py-gutter-sm font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div
            className="flex flex-wrap items-center gap-gutter-sm pb-gutter-xl mb-gutter-xl border-b border-outline-variant/40"
            role="tablist"
            aria-label="Filter events by category"
          >
            {EVENT_CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(cat)}
                  className={`font-label text-label-md px-gutter-md py-gutter-sm rounded-full transition-colors duration-state-change whitespace-nowrap ${
                    isSelected
                      ? 'bg-accent text-on-accent'
                      : 'bg-surface text-on-surface hover:bg-surface-container-low'
                  }`}
                >
                  {cat === 'All' ? 'All Events' : cat}
                </button>
              );
            })}
          </div>

          {/* 3-Column Event Card Grid */}
          {filteredEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
              {filteredEvents.map((ev) => (
                <article
                  key={ev.title}
                  className="h-full bg-surface rounded-lg overflow-hidden border border-outline-variant/40 flex flex-col group"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <SafeImage
                      src={ev.img}
                      alt={ev.title}
                      className="w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
                    />
                  </div>
                  <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
                    <div className="flex flex-col gap-gutter-xs">
                      <div className="flex items-center justify-between gap-gutter-sm">
                        <span className="bg-accent text-on-accent font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full">
                          {ev.cat}
                        </span>
                        <span className="inline-flex items-center gap-1 font-label text-label-sm text-on-surface-variant">
                          <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                            calendar_today
                          </span>
                          Sample Date
                        </span>
                      </div>
                      <h3 className="font-headline text-title-lg text-on-surface pt-gutter-xs">
                        {ev.title}
                      </h3>
                      <p className="font-body text-body-sm text-on-surface-variant line-clamp-2">
                        {ev.desc}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedEvent(ev)}
                      className="self-start inline-flex items-center gap-gutter-xs font-label text-label-md text-primary hover:underline"
                    >
                      <span>View Event</span>
                      <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="bg-surface rounded-lg p-gutter-xl text-center border border-outline-variant/40">
              <p className="font-headline text-title-lg text-on-surface">
                No matching sample events found.
              </p>
              <p className="font-body text-body-sm text-on-surface-variant mt-gutter-xs">
                Try selecting another category or clearing your search.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* School Photo Gallery (Asymmetric Bento Grid) */}
      <section className="bg-surface text-on-surface py-section-sm md:py-section-lg">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md md:gap-gutter-xl mb-gutter-xl md:mb-section-sm">
            <div className="flex flex-col gap-gutter-sm">
              <div className="inline-flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                  photo_library
                </span>
                <span className="font-label text-label-md text-on-surface-variant">
                  Captured Moments • Sample Gallery
                </span>
              </div>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Memories that last a lifetime.
              </h2>
            </div>
            <p className="font-body text-body-md text-on-surface-variant max-w-md">
              A glimpse into the vibrant experiences, creativity, learning, and celebrations at Raj
              Public School.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-gutter-md">
            <button
              type="button"
              onClick={() => setLightboxIndex(0)}
              className="sm:col-span-2 md:col-span-7 md:row-span-2 relative rounded-lg overflow-hidden min-h-[260px] md:min-h-[380px] group text-left"
            >
              <SafeImage
                src={GALLERY_ITEMS[0].img}
                alt="School Celebrations"
                className="w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
              />
              <div className="absolute inset-0 bento-scrim" />
              <span className="absolute bottom-4 left-4 bg-accent text-on-accent font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full">
                School Celebrations
              </span>
            </button>

            <button
              type="button"
              onClick={() => setLightboxIndex(1)}
              className="md:col-span-5 relative rounded-lg overflow-hidden h-44 group text-left"
            >
              <SafeImage
                src={GALLERY_ITEMS[1].img}
                alt="Classroom Activities"
                className="w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
              />
              <div className="absolute inset-0 bento-scrim" />
              <span className="absolute bottom-3 left-3 bg-surface text-on-surface font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full">
                Classroom Activities
              </span>
            </button>

            <button
              type="button"
              onClick={() => setLightboxIndex(2)}
              className="md:col-span-5 relative rounded-lg overflow-hidden h-44 group text-left"
            >
              <SafeImage
                src={GALLERY_ITEMS[2].img}
                alt="Sports Competitions"
                className="w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
              />
              <div className="absolute inset-0 bento-scrim" />
              <span className="absolute bottom-3 left-3 bg-surface text-on-surface font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full">
                Sports Competitions
              </span>
            </button>

            <button
              type="button"
              onClick={() => setLightboxIndex(3)}
              className="md:col-span-4 relative rounded-lg overflow-hidden h-56 group text-left"
            >
              <SafeImage
                src={GALLERY_ITEMS[3].img}
                alt="Cultural Performances"
                className="w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
              />
              <div className="absolute inset-0 bento-scrim" />
              <span className="absolute bottom-3 left-3 bg-surface text-on-surface font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full">
                Cultural Performances
              </span>
            </button>

            <button
              type="button"
              onClick={() => setLightboxIndex(4)}
              className="md:col-span-4 relative rounded-lg overflow-hidden h-56 group text-left"
            >
              <SafeImage
                src={GALLERY_ITEMS[4].img}
                alt="Art and Creativity"
                className="w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
              />
              <div className="absolute inset-0 bento-scrim" />
              <span className="absolute bottom-3 left-3 bg-surface text-on-surface font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full">
                Art &amp; Creativity
              </span>
            </button>

            <button
              type="button"
              onClick={() => setLightboxIndex(5)}
              className="md:col-span-4 relative rounded-lg overflow-hidden h-56 group text-left"
            >
              <SafeImage
                src={GALLERY_ITEMS[5].img}
                alt="Science Exhibitions"
                className="w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
              />
              <div className="absolute inset-0 bento-scrim" />
              <span className="absolute bottom-3 left-3 bg-surface text-on-surface font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full">
                Science Exhibitions
              </span>
            </button>

            <button
              type="button"
              onClick={() => setLightboxIndex(6)}
              className="md:col-span-6 relative rounded-lg overflow-hidden h-56 group text-left"
            >
              <SafeImage
                src={GALLERY_ITEMS[6].img}
                alt="Group Activities"
                className="w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
              />
              <div className="absolute inset-0 bento-scrim" />
              <span className="absolute bottom-3 left-3 bg-surface text-on-surface font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full">
                Group Activities
              </span>
            </button>

            <button
              type="button"
              onClick={() => setLightboxIndex(7)}
              className="md:col-span-6 relative rounded-lg overflow-hidden h-56 group text-left"
            >
              <SafeImage
                src={GALLERY_ITEMS[7].img}
                alt="Award Ceremonies"
                className="w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
              />
              <div className="absolute inset-0 bento-scrim" />
              <span className="absolute bottom-3 left-3 bg-surface text-on-surface font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full">
                Award Ceremonies
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* School Life Highlight Section */}
      <section className="bg-primary text-on-primary py-section-sm md:py-section-lg">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-center">
          <div className="md:col-span-6 rounded-lg overflow-hidden border border-on-primary/15">
            <SafeImage
              src={IMAGES.facilitySports}
              alt="Students participating in sports and activities"
              className="w-full h-64 md:h-[400px] object-cover"
            />
          </div>
          <div className="md:col-span-6 flex flex-col items-start gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-accent">Learning Beyond Books</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-primary text-balance">
                Discover. Participate. Grow.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md w-full">
              {[
                { icon: 'palette', label: 'Creativity & Expression' },
                { icon: 'groups', label: 'Teamwork & Leadership' },
                { icon: 'directions_run', label: 'Sports & Wellness' },
                { icon: 'celebration', label: 'Cultural Awareness' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="bg-primary-container rounded-lg p-gutter-md flex items-center gap-gutter-sm border border-on-primary/10"
                >
                  <span className="material-symbols-outlined text-title-lg text-accent" aria-hidden="true">
                    {item.icon}
                  </span>
                  <span className="font-headline text-title-md text-on-primary">{item.label}</span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="w-full sm:w-auto inline-flex items-center justify-between sm:justify-start gap-gutter-sm bg-accent text-on-accent font-label text-label-lg pl-gutter-lg pr-gutter-sm py-gutter-sm rounded-full hover:bg-accent-soft transition-colors duration-state-change"
            >
              <span>Explore Our School</span>
              <span
                className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-on-primary"
                aria-hidden="true"
              >
                <span className="material-symbols-outlined text-body-md">
                  keyboard_double_arrow_right
                </span>
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Admission Call to Action (Lime-Green Banner) */}
      <section className="bg-accent text-on-accent py-section-sm md:py-section-lg">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg md:gap-gutter-xl">
          <div className="max-w-xl flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-accent text-balance">
              Be part of something extraordinary.
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-on-accent/90 text-pretty">
              Give your child opportunities to learn, explore, participate, and build meaningful
              memories.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm md:gap-gutter-md shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('admission', 'enquiry-form')}
              className="inline-flex items-center justify-between sm:justify-start gap-gutter-sm bg-primary text-on-primary font-label text-label-lg pl-gutter-lg pr-gutter-sm py-gutter-sm rounded-full hover:bg-primary-container transition-colors duration-state-change"
            >
              <span>Apply for Admission</span>
              <span
                className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-accent text-on-accent"
                aria-hidden="true"
              >
                <span className="material-symbols-outlined text-body-md">
                  keyboard_double_arrow_right
                </span>
              </span>
            </button>

            <a
              href={SCHOOL_INFO.whatsappBaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-gutter-sm bg-surface text-on-surface font-label text-label-lg px-gutter-lg py-gutter-md rounded-full hover:bg-surface-warm transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-primary text-title-md" aria-hidden="true">
                chat
              </span>
              <span>Enquire on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* Event Details Modal */}
      {selectedEvent && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="event-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeEventModal();
          }}
          className="modal-backdrop fixed inset-0 z-50 bg-primary/75 flex items-center justify-center p-gutter-md md:p-gutter-lg"
        >
          <div className="bg-surface text-on-surface rounded-lg max-w-2xl w-full overflow-hidden border border-outline-variant/40 flex flex-col max-h-[90vh] overflow-y-auto">
            <div className="relative h-56 md:h-64 w-full shrink-0">
              <SafeImage
                src={selectedEvent.img}
                alt={selectedEvent.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={closeEventModal}
                aria-label="Close event modal"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-surface text-on-surface flex items-center justify-center hover:bg-surface-warm"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <div className="p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <span className="bg-accent text-on-accent font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full">
                  {selectedEvent.cat}
                </span>
                <span className="font-label text-label-sm text-on-surface-variant">
                  {selectedEvent.date}
                </span>
              </div>
              <h3 id="event-modal-title" className="font-headline text-headline-sm text-on-surface">
                {selectedEvent.title}
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">{selectedEvent.desc}</p>
              <div className="grid grid-cols-2 gap-gutter-md pt-gutter-xs">
                <SafeImage
                  src={selectedEvent.extra1}
                  alt="Event highlight"
                  className="w-full h-28 object-cover rounded"
                />
                <SafeImage
                  src={selectedEvent.extra2}
                  alt="Event highlight"
                  className="w-full h-28 object-cover rounded"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Gallery Lightbox */}
      {lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo gallery lightbox"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeGallery();
          }}
          className="modal-backdrop fixed inset-0 z-50 bg-primary/95 text-on-primary flex flex-col items-center justify-center p-gutter-md md:p-gutter-xl"
        >
          <div className="max-w-4xl w-full flex items-center justify-between mb-gutter-md">
            <span className="font-label text-label-md text-accent tabular-nums">
              {lightboxIndex + 1} / {GALLERY_ITEMS.length}
            </span>
            <button
              type="button"
              onClick={closeGallery}
              aria-label="Close lightbox"
              className="w-10 h-10 rounded-full bg-primary-container text-on-primary flex items-center justify-center hover:bg-accent hover:text-on-accent"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                close
              </span>
            </button>
          </div>
          <div className="max-w-4xl w-full relative flex items-center justify-center gap-gutter-sm md:gap-gutter-md">
            <button
              type="button"
              onClick={() =>
                setLightboxIndex((lightboxIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length)
              }
              aria-label="Previous photo"
              className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-primary-container text-on-primary flex items-center justify-center shrink-0 hover:bg-accent hover:text-on-accent"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                arrow_back
              </span>
            </button>
            <div className="flex-1 flex items-center justify-center">
              <SafeImage
                key={lightboxIndex}
                src={GALLERY_ITEMS[lightboxIndex].img}
                alt={GALLERY_ITEMS[lightboxIndex].caption}
                className="max-h-[70vh] w-full object-contain rounded-lg"
              />
            </div>
            <button
              type="button"
              onClick={() => setLightboxIndex((lightboxIndex + 1) % GALLERY_ITEMS.length)}
              aria-label="Next photo"
              className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-primary-container text-on-primary flex items-center justify-center shrink-0 hover:bg-accent hover:text-on-accent"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
          <p className="font-headline text-title-md text-on-primary mt-gutter-md text-center">
            {GALLERY_ITEMS[lightboxIndex].caption}
          </p>
        </div>
      )}
    </>
  );
}
