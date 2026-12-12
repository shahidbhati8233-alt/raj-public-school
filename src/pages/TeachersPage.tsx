import { useEffect, useMemo, useRef, useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import {
  FACULTY_LIST,
  FacultyMember,
  IMAGES,
  PageRoute,
  SCHOOL_INFO,
} from '../data/schoolData';

interface TeachersPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const DEPARTMENTS = ['All', 'Primary', 'Middle School', 'Secondary', 'Senior Secondary'] as const;

export function TeachersPage({ onNavigate }: TeachersPageProps) {
  const [activeDept, setActiveDept] = useState<(typeof DEPARTMENTS)[number]>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTeacher, setSelectedTeacher] = useState<FacultyMember | null>(null);
  const closeTimer = useRef<number | null>(null);

  const filteredFaculty = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FACULTY_LIST.filter((f) => {
      const matchesDept = activeDept === 'All' || f.dept === activeDept;
      const matchesQuery =
        !q ||
        f.name.toLowerCase().includes(q) ||
        f.subject.toLowerCase().includes(q) ||
        f.dept.toLowerCase().includes(q);
      return matchesDept && matchesQuery;
    });
  }, [activeDept, searchQuery]);

  const closeTeacherModal = () => {
    const dialog = document.querySelector<HTMLElement>('[aria-labelledby="modal-name"]');
    if (!dialog) {
      setSelectedTeacher(null);
      return;
    }
    dialog.classList.add('is-closing');
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setSelectedTeacher(null), 180);
  };

  useEffect(() => {
    if (!selectedTeacher) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeTeacherModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    };
  }, [selectedTeacher]);

  return (
    <>
      {/* Teachers Page Hero */}
      <section className="relative bg-primary text-on-primary overflow-hidden">
        <div className="md:hidden relative h-60 w-full">
          <SafeImage
            src={IMAGES.teachersGroup}
            alt="Dedicated Indian school teachers at Raj Public School"
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 hero-scrim-mobile" />
        </div>
        <div className="hidden md:block absolute inset-0">
          <SafeImage
            src={IMAGES.teachersGroup}
            alt="Dedicated Indian school teachers at Raj Public School"
            loading="eager"
            className="w-full h-full object-cover object-right"
          />
          <div className="absolute inset-0 hero-scrim" />
        </div>

        <div className="relative max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg min-h-[300px] md:min-h-[400px] py-section-sm flex items-center -mt-gutter-xl md:mt-0">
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
                <span className="font-label text-label-sm text-accent">Teachers</span>
              </nav>
              <span className="font-label text-label-md text-on-primary-container">
                Our Dedicated Educators
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary text-balance">
              Great Teachers. <span className="text-accent">Brighter Futures.</span>
            </h1>

            <p className="font-body text-body-md md:text-body-lg text-on-primary-container max-w-xl text-pretty">
              Meet the dedicated educators who inspire curiosity, encourage creativity, and guide
              students toward academic and personal excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Faculty Introduction */}
      <section className="bg-surface text-on-surface py-section-sm md:py-section-lg">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl md:gap-section-sm">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md md:gap-gutter-xl items-end">
            <div className="md:col-span-6 flex flex-col gap-gutter-sm">
              <div className="inline-flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                  psychology
                </span>
                <span className="font-label text-label-md text-on-surface-variant">
                  The People Behind Excellence
                </span>
              </div>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Passionate educators who make a difference.
              </h2>
            </div>
            <div className="md:col-span-6">
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                At Raj Public School, teaching goes beyond delivering lessons. Our faculty pairs
                subject clarity with individual attention and thoughtful, interactive methods so every
                student feels encouraged to ask, explore, and grow with confidence.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
            <article className="bg-surface-warm text-on-surface rounded-lg p-gutter-lg md:p-gutter-xl flex items-start gap-gutter-md">
              <div className="w-11 h-11 rounded-full bg-surface text-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                  co_present
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-title-lg text-on-surface">Dedicated Educators</h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Committed mentors who guide every student with patience and care.
                </p>
              </div>
            </article>

            <article className="bg-accent text-on-accent rounded-lg p-gutter-lg md:p-gutter-xl flex items-start gap-gutter-md">
              <div className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                  person_search
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-title-lg text-on-accent">
                  Student-Focused Teaching
                </h3>
                <p className="font-body text-body-sm text-on-accent/90">
                  Lessons paced around understanding, curiosity, and individual strengths.
                </p>
              </div>
            </article>

            <article className="bg-primary text-on-primary rounded-lg p-gutter-lg md:p-gutter-xl flex items-start gap-gutter-md">
              <div className="w-11 h-11 rounded-full bg-primary-container text-accent flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                  model_training
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-title-lg text-on-primary">Continuous Learning</h3>
                <p className="font-body text-body-sm text-on-primary-container">
                  Educators who refine their craft through modern pedagogy and collaboration.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* School Leadership */}
      <section className="bg-surface-warm text-on-surface py-section-sm md:py-section-lg">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg">
          <div className="flex flex-col gap-gutter-sm mb-gutter-xl md:mb-section-sm">
            <div className="inline-flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                workspace_premium
              </span>
              <span className="font-label text-label-md text-on-surface-variant">
                Academic Leadership • Editable Placeholders
              </span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Leadership that inspires progress.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            {/* Principal Profile */}
            <article className="bg-surface rounded-lg overflow-hidden border border-outline-variant/40 grid grid-cols-1 sm:grid-cols-12 items-stretch">
              <div className="sm:col-span-5">
                <SafeImage
                  src={IMAGES.principalPortrait}
                  alt="Principal portrait placeholder"
                  className="w-full h-64 sm:h-full sm:min-h-[280px] object-cover object-top"
                />
              </div>
              <div className="sm:col-span-7 p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-sm">
                  <span className="self-start bg-accent text-on-accent font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full">
                    Principal
                  </span>
                  <h3 className="font-headline text-headline-sm text-on-surface">
                    Dr. Ananya Deshmukh
                  </h3>
                  <p className="font-label text-label-md text-on-surface-variant">
                    M.A., Ph.D. in Education (Placeholder)
                  </p>
                  <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                    Leads Raj Public School with a focus on academic clarity, compassionate
                    discipline, and strong home-school partnerships.
                  </p>
                </div>
              </div>
            </article>

            {/* Vice Principal Profile */}
            <article className="bg-surface rounded-lg overflow-hidden border border-outline-variant/40 grid grid-cols-1 sm:grid-cols-12 items-stretch">
              <div className="sm:col-span-5">
                <SafeImage
                  src={IMAGES.vicePrincipalPortrait}
                  alt="Vice Principal portrait placeholder"
                  className="w-full h-64 sm:h-full sm:min-h-[280px] object-cover object-top"
                />
              </div>
              <div className="sm:col-span-7 p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-sm">
                  <span className="self-start bg-accent text-on-accent font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full">
                    Vice Principal
                  </span>
                  <h3 className="font-headline text-headline-sm text-on-surface">
                    Mr. Arvind Kulkarni
                  </h3>
                  <p className="font-label text-label-md text-on-surface-variant">
                    M.Sc., B.Ed. (Placeholder)
                  </p>
                  <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                    Oversees curriculum coordination, faculty mentoring, and daily campus operations
                    to support every student&apos;s progress.
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Faculty Directory */}
      <section className="bg-surface text-on-surface py-section-sm md:py-section-lg">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md md:gap-gutter-xl mb-gutter-xl">
            <div className="max-w-xl flex flex-col gap-gutter-sm">
              <div className="inline-flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                  diversity_3
                </span>
                <span className="font-label text-label-md text-on-surface-variant">
                  Meet Our Faculty
                </span>
              </div>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                The minds behind every milestone.
              </h2>
            </div>
            <p className="font-body text-body-md text-on-surface-variant max-w-md">
              Explore our teaching team and discover the educators who support students throughout
              their learning journey.
            </p>
          </div>

          {/* Filter Bar & Search */}
          <div className="flex flex-col md:flex-row flex-wrap md:items-center justify-between gap-gutter-md pb-gutter-xl mb-gutter-xl border-b border-outline-variant/40">
            <div
              className="flex flex-wrap items-center gap-gutter-sm"
              role="tablist"
              aria-label="Filter teachers by department"
            >
              {DEPARTMENTS.map((dept) => {
                const isSelected = activeDept === dept;
                return (
                  <button
                    key={dept}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveDept(dept)}
                    className={`font-label text-label-md px-gutter-md py-gutter-sm rounded-full transition-colors duration-state-change whitespace-nowrap ${
                      isSelected
                        ? 'bg-accent text-on-accent'
                        : 'bg-surface-warm text-on-surface hover:bg-surface-container'
                    }`}
                  >
                    {dept === 'All' ? 'All Teachers' : dept}
                  </button>
                );
              })}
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
                placeholder="Search teachers..."
                aria-label="Search teachers"
                className="w-full bg-surface-warm border border-outline-variant/50 rounded-full pl-10 pr-gutter-md py-gutter-sm font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          {/* 4-Column Faculty Grid */}
          {filteredFaculty.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md md:gap-gutter-lg items-stretch">
              {filteredFaculty.map((item) => (
                <article
                  key={item.name}
                  className="h-full bg-surface-warm rounded-lg overflow-hidden border border-outline-variant/40 flex flex-col transition-transform duration-state-change hover:-translate-y-0.5"
                >
                  <div className="aspect-[4/5] w-full overflow-hidden">
                    <SafeImage
                      src={item.img}
                      alt={item.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
                    <div className="flex flex-col gap-gutter-xs">
                      <span className="self-start bg-accent text-on-accent font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full">
                        {item.subject}
                      </span>
                      <h3 className="font-headline text-title-lg text-on-surface pt-gutter-xs">
                        {item.name}
                      </h3>
                      <p className="font-body text-body-sm text-on-surface-variant">{item.qual}</p>
                      <p className="font-label text-label-sm text-on-surface-variant">{item.dept}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedTeacher(item)}
                      className="self-start inline-flex items-center gap-gutter-xs font-label text-label-md text-primary hover:underline"
                    >
                      <span>View Profile</span>
                      <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="bg-surface-warm rounded-lg p-gutter-xl text-center border border-outline-variant/40">
              <p className="font-headline text-title-lg text-on-surface">
                No matching faculty profiles found.
              </p>
              <p className="font-body text-body-sm text-on-surface-variant mt-gutter-xs">
                Try selecting another department or clearing your search.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Our Teaching Philosophy */}
      <section className="bg-primary text-on-primary py-section-sm md:py-section-lg">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-center">
          <div className="md:col-span-6 rounded-lg overflow-hidden border border-on-primary/15">
            <SafeImage
              src={IMAGES.aboutClassroomLearning}
              alt="Teacher interacting with students in a classroom"
              className="w-full h-64 md:h-[420px] object-cover"
            />
          </div>
          <div className="md:col-span-6 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-accent">Our Teaching Philosophy</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-primary text-balance">
                Teaching beyond textbooks.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              {[
                {
                  icon: 'lightbulb',
                  title: 'Concept-Based Learning',
                  desc: 'Building deep understanding rather than rote memorization.',
                },
                {
                  icon: 'person',
                  title: 'Individual Attention',
                  desc: "Recognizing each learner's pace, curiosity, and potential.",
                },
                {
                  icon: 'forum',
                  title: 'Interactive Classrooms',
                  desc: 'Encouraging questions, dialogue, and hands-on exploration.',
                },
                {
                  icon: 'verified_user',
                  title: 'Character Development',
                  desc: 'Weaving empathy, discipline, and integrity into daily life.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="bg-primary-container rounded-lg p-gutter-lg flex flex-col gap-gutter-sm border border-on-primary/10"
                >
                  <span className="material-symbols-outlined text-headline-sm text-accent" aria-hidden="true">
                    {item.icon}
                  </span>
                  <h3 className="font-headline text-title-md text-on-primary">{item.title}</h3>
                  <p className="font-body text-body-sm text-on-primary-container">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Admission Call to Action (Lime-Green Banner) */}
      <section className="bg-accent text-on-accent py-section-sm md:py-section-lg">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg md:gap-gutter-xl">
          <div className="max-w-xl flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-accent text-balance">
              Let your child learn, grow and achieve.
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-on-accent/90 text-pretty">
              Discover the difference a supportive learning environment can make.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm md:gap-gutter-md shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('admission', 'enquiry-form')}
              className="inline-flex items-center justify-between sm:justify-start gap-gutter-sm bg-primary text-on-primary font-label text-label-lg pl-gutter-lg pr-gutter-sm py-gutter-sm rounded-full transition-colors duration-state-change hover:bg-primary-container"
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
              className="inline-flex items-center justify-center gap-gutter-sm bg-surface text-on-surface font-label text-label-lg px-gutter-lg py-gutter-md rounded-full transition-colors duration-state-change hover:bg-surface-warm"
            >
              <span className="material-symbols-outlined text-primary text-title-md" aria-hidden="true">
                chat
              </span>
              <span>Enquire on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* Teacher Profile Modal */}
      {selectedTeacher && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-name"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeTeacherModal();
          }}
          className="modal-backdrop fixed inset-0 z-50 bg-primary/70 flex items-center justify-center p-gutter-md md:p-gutter-lg"
        >
          <div className="bg-surface text-on-surface rounded-lg max-w-2xl w-full overflow-hidden border border-outline-variant/40 grid grid-cols-1 md:grid-cols-12 max-h-[90vh] overflow-y-auto">
            <div className="md:col-span-5">
              <SafeImage
                src={selectedTeacher.img}
                alt={selectedTeacher.name}
                className="w-full h-64 md:h-full md:min-h-[340px] object-cover object-top"
              />
            </div>
            <div className="md:col-span-7 p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-start justify-between gap-gutter-sm">
                  <span className="bg-accent text-on-accent font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full">
                    {selectedTeacher.subject}
                  </span>
                  <button
                    type="button"
                    onClick={closeTeacherModal}
                    aria-label="Close modal"
                    className="w-8 h-8 rounded-full bg-surface-warm text-on-surface flex items-center justify-center hover:bg-surface-container"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      close
                    </span>
                  </button>
                </div>
                <h3 id="modal-name" className="font-headline text-headline-sm text-on-surface">
                  {selectedTeacher.name}
                </h3>
                <p className="font-label text-label-md text-primary">
                  {selectedTeacher.designation}
                </p>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Qualification: {selectedTeacher.qual} (Placeholder)
                </p>
                <p className="font-body text-body-md text-on-surface-variant pt-gutter-xs">
                  {selectedTeacher.bio}
                </p>
              </div>
              <div className="border-t border-outline-variant/40 pt-gutter-md flex items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-sm text-on-surface-variant">
                  Department: {selectedTeacher.dept}
                </span>
                <span className="font-label text-label-sm text-on-surface-variant">
                  Sample Faculty Profile
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
