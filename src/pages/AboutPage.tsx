import { SafeImage } from '../components/SafeImage';
import { IMAGES, PageRoute, SCHOOL_INFO } from '../data/schoolData';

interface AboutPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <>
      {/* About Page Hero */}
      <section className="relative bg-primary text-on-primary overflow-hidden">
        <div className="md:hidden relative h-60 w-full">
          <SafeImage
            src={IMAGES.aboutHeroCampus}
            alt="Raj Public School campus with students and teachers"
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 hero-scrim-mobile" />
        </div>
        <div className="hidden md:block absolute inset-0">
          <SafeImage
            src={IMAGES.aboutHeroCampus}
            alt="Raj Public School campus with students and teachers"
            loading="eager"
            className="w-full h-full object-cover object-right"
          />
          <div className="absolute inset-0 hero-scrim" />
        </div>

        <div className="relative max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg min-h-[300px] md:min-h-[400px] py-section-sm flex items-center -mt-gutter-xl md:mt-0">
          <div className="max-w-2xl flex flex-col items-start gap-gutter-md">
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
              <span className="font-label text-label-sm text-accent">About Us</span>
            </nav>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary text-balance">
              Education with Purpose. <span className="text-accent">Excellence with Values.</span>
            </h1>

            <p className="font-body text-body-md md:text-body-lg text-on-primary-container max-w-xl text-pretty">
              Discover the philosophy, values, and commitment that define Raj Public School.
            </p>
          </div>
        </div>
      </section>

      {/* Our School Introduction */}
      <section className="bg-surface text-on-surface py-section-sm md:py-section-lg">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-center">
          {/* Left Side: Campus + Overlapping Classroom + Lime Card */}
          <div className="md:col-span-6 flex flex-col gap-gutter-md">
            <div className="relative pb-gutter-md md:pb-gutter-xl">
              <div className="rounded-lg overflow-hidden">
                <SafeImage
                  src={IMAGES.aboutCampusBuilding}
                  alt="Raj Public School campus building exterior"
                  className="w-full h-56 md:h-80 object-cover"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-gutter-md -mt-8 md:-mt-14 px-gutter-sm md:px-gutter-md relative z-10 items-stretch">
                <div className="sm:col-span-7 rounded-lg overflow-hidden border-4 border-surface">
                  <SafeImage
                    src={IMAGES.aboutClassroomLearning}
                    alt="Students learning in classroom"
                    className="w-full h-40 md:h-44 object-cover"
                  />
                </div>
                <div className="sm:col-span-5 bg-accent text-on-accent rounded-lg p-gutter-md md:p-gutter-lg flex flex-col justify-between gap-gutter-sm border-4 border-surface">
                  <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      school
                    </span>
                  </div>
                  <span className="font-headline text-title-md text-on-accent">
                    Learning Beyond Boundaries.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Editorial Philosophy */}
          <div className="md:col-span-6 flex flex-col items-start gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <div className="inline-flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                  apartment
                </span>
                <span className="font-label text-label-md text-on-surface-variant">Who We Are</span>
              </div>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Creating a foundation for a brighter tomorrow.
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                At Raj Public School, education is a thoughtful balance of structured academic learning,
                everyday discipline, creative expression, and personal confidence. We believe every
                student flourishes when guided with patience, clear expectations, and genuine care.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm md:gap-gutter-md w-full">
              {[
                'Quality Education',
                'Student-Centered Learning',
                'Strong Moral Values',
                'Holistic Development',
              ].map((pillar) => (
                <div
                  key={pillar}
                  className="bg-surface-warm rounded-lg p-gutter-md flex items-center gap-gutter-sm"
                >
                  <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">
                    check_circle
                  </span>
                  <span className="font-label text-label-lg text-on-surface">{pillar}</span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onNavigate('admission')}
              className="w-full sm:w-auto inline-flex items-center justify-between sm:justify-start gap-gutter-sm bg-accent text-on-accent font-label text-label-lg pl-gutter-lg pr-gutter-sm py-gutter-sm rounded-full transition-colors duration-state-change ease-state-change hover:bg-accent-soft"
            >
              <span>Explore Admissions</span>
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

      {/* Our Vision and Mission */}
      <section className="bg-surface-warm text-on-surface py-section-sm md:py-section-lg">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg">
          <div className="flex flex-col gap-gutter-sm mb-gutter-xl md:mb-section-sm max-w-2xl">
            <div className="inline-flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                explore
              </span>
              <span className="font-label text-label-md text-on-surface-variant">
                Purpose &amp; Direction
              </span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Guided by purpose, driven by excellence.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            {/* Vision Card */}
            <article className="relative bg-accent text-on-accent rounded-lg p-gutter-lg md:p-gutter-xl overflow-hidden flex flex-col justify-between gap-gutter-xl">
              <svg
                className="absolute -right-12 -bottom-12 w-56 h-56 text-primary/10 pointer-events-none"
                viewBox="0 0 200 200"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="100" cy="100" r="85" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="100" cy="100" r="55" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <div className="relative flex flex-col gap-gutter-md">
                <div className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                    visibility
                  </span>
                </div>
                <h3 className="font-headline text-headline-md text-on-accent">Our Vision</h3>
                <p className="font-body text-body-md md:text-body-lg text-on-accent/90 text-pretty">
                  To nurture confident, responsible, knowledgeable, and compassionate individuals who
                  are prepared for the opportunities and challenges of tomorrow.
                </p>
              </div>
            </article>

            {/* Mission Card */}
            <article className="relative bg-primary text-on-primary rounded-lg p-gutter-lg md:p-gutter-xl overflow-hidden flex flex-col justify-between gap-gutter-xl">
              <svg
                className="absolute -right-12 -bottom-12 w-56 h-56 text-accent/10 pointer-events-none"
                viewBox="0 0 200 200"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="100" cy="100" r="85" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="100" cy="100" r="55" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <div className="relative flex flex-col gap-gutter-md">
                <div className="w-12 h-12 rounded-full bg-primary-container text-accent flex items-center justify-center">
                  <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                    flag
                  </span>
                </div>
                <h3 className="font-headline text-headline-md text-on-primary">Our Mission</h3>
                <p className="font-body text-body-md md:text-body-lg text-on-primary-container text-pretty">
                  To provide meaningful education through dedicated teaching, innovative learning,
                  strong values, and a supportive environment that encourages every student to grow.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Principal's Message */}
      <section className="bg-surface text-on-surface py-section-sm md:py-section-lg">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-center">
          <div className="md:col-span-5 relative">
            <div className="rounded-lg overflow-hidden bg-surface-warm">
              <SafeImage
                src={IMAGES.principalPortrait}
                alt="Principal portrait placeholder — Raj Public School"
                className="w-full h-[360px] md:h-[440px] object-cover object-top"
              />
            </div>
            <div className="bg-accent text-on-accent rounded-lg px-gutter-lg py-gutter-md mt-gutter-md inline-flex flex-col gap-gutter-xs">
              <span className="font-headline text-title-md text-on-accent">
                Principal, Raj Public School
              </span>
              <span className="font-label text-label-sm text-on-accent/80">
                Draft Portrait &amp; Message — Pending School Approval
              </span>
            </div>
          </div>

          <div className="md:col-span-7 flex flex-col items-start gap-gutter-lg">
            <div className="inline-flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                format_quote
              </span>
              <span className="font-label text-label-md text-on-surface-variant">
                From the Principal&apos;s Desk
              </span>
            </div>

            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Every child has the potential to achieve greatness.
            </h2>

            <div className="bg-surface-warm rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md relative">
              <span className="material-symbols-outlined text-headline-lg text-primary/25" aria-hidden="true">
                format_quote
              </span>
              <p className="font-body text-body-md md:text-body-lg text-on-surface text-pretty">
                At Raj Public School, we view education as a shared journey between dedicated teachers,
                curious students, and supportive parents. Our focus extends beyond textbooks—we
                cultivate quiet discipline, creative thinking, and self-confidence so that every
                learner feels valued and prepared for life.
              </p>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Together, we strive to build a warm, respectful campus where students ask questions
                freely, discover their strengths, and grow into thoughtful citizens.
              </p>
              <div className="border-t border-outline-variant/50 pt-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
                <div className="flex flex-col">
                  <span className="font-headline text-title-lg text-on-surface">Dr. Ananya Deshmukh</span>
                  <span className="font-label text-label-md text-on-surface-variant">
                    Principal, Raj Public School (Name Placeholder)
                  </span>
                </div>
                <span className="font-headline text-title-md text-primary italic">
                  [Signature Placeholder]
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Core Values */}
      <section className="bg-surface-warm text-on-surface py-section-sm md:py-section-lg">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg">
          <div className="flex flex-col gap-gutter-sm mb-gutter-xl md:mb-section-sm max-w-2xl">
            <div className="inline-flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                stars
              </span>
              <span className="font-label text-label-md text-on-surface-variant">Our Core Values</span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Values that shape every learner.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
            {[
              {
                variant: 'surface',
                icon: 'school',
                title: 'Academic Excellence',
                desc: 'Encouraging conceptual clarity, curiosity, and steady intellectual growth in every subject.',
              },
              {
                variant: 'accent',
                icon: 'shield',
                title: 'Discipline',
                desc: 'Building self-regulation, punctuality, and focus that support lifelong personal success.',
              },
              {
                variant: 'primary',
                icon: 'handshake',
                title: 'Integrity',
                desc: 'Practicing honesty, fairness, and moral courage in both words and daily actions.',
              },
              {
                variant: 'primary',
                icon: 'lightbulb',
                title: 'Creativity',
                desc: 'Nurturing original thinking, artistic expression, and joyful problem-solving.',
              },
              {
                variant: 'surface',
                icon: 'favorite',
                title: 'Respect',
                desc: 'Fostering kindness, empathy, and mutual regard for peers, teachers, and elders.',
              },
              {
                variant: 'accent',
                icon: 'groups',
                title: 'Responsibility',
                desc: 'Inspiring students to take ownership of their learning, community, and environment.',
              },
            ].map((val) => {
              const cardClasses =
                val.variant === 'accent'
                  ? 'bg-accent text-on-accent'
                  : val.variant === 'primary'
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface text-on-surface border border-outline-variant/40';
              const iconClasses =
                val.variant === 'accent'
                  ? 'bg-primary/10 text-on-accent'
                  : val.variant === 'primary'
                  ? 'bg-primary-container text-accent'
                  : 'bg-surface-warm text-primary';
              const bodyClasses =
                val.variant === 'accent'
                  ? 'text-on-accent/90'
                  : val.variant === 'primary'
                  ? 'text-on-primary-container'
                  : 'text-on-surface-variant';

              return (
                <article
                  key={val.title}
                  className={`h-full rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md ${cardClasses}`}
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${iconClasses}`}>
                    <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                      {val.icon}
                    </span>
                  </div>
                  <h3 className="font-headline text-headline-sm">{val.title}</h3>
                  <p className={`font-body text-body-md ${bodyClasses}`}>{val.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Learning Environment (Asymmetric Bento Grid) */}
      <section className="bg-surface text-on-surface py-section-sm md:py-section-lg">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md md:gap-gutter-xl mb-gutter-xl md:mb-section-sm">
            <div className="flex flex-col gap-gutter-sm">
              <div className="inline-flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                  photo_library
                </span>
                <span className="font-label text-label-md text-on-surface-variant">
                  Learning Environment • Editable Placeholders
                </span>
              </div>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                More than classrooms. A place to grow.
              </h2>
            </div>
            <p className="font-body text-body-md text-on-surface-variant max-w-md">
              Every corner of the campus is designed to encourage curiosity, teamwork, and active
              discovery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md">
            <div className="md:col-span-7 md:row-span-2 relative rounded-lg overflow-hidden min-h-[280px] md:min-h-[420px]">
              <SafeImage
                src={IMAGES.aboutClassroomLearning}
                alt="Classroom learning"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bento-scrim" />
              <div className="absolute bottom-0 left-0 right-0 p-gutter-lg flex flex-col gap-gutter-xs">
                <span className="self-start bg-accent text-on-accent font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full">
                  Academics
                </span>
                <h3 className="font-headline text-headline-sm text-on-primary">Classroom Learning</h3>
              </div>
            </div>

            <div className="md:col-span-5 relative rounded-lg overflow-hidden h-52">
              <SafeImage
                src={IMAGES.facilitySports}
                alt="Sports and physical activities"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bento-scrim" />
              <div className="absolute bottom-0 left-0 right-0 p-gutter-md">
                <h3 className="font-headline text-title-lg text-on-primary">
                  Sports &amp; Physical Activities
                </h3>
              </div>
            </div>

            <div className="md:col-span-5 relative rounded-lg overflow-hidden h-52">
              <SafeImage
                src={IMAGES.facilityComputer}
                alt="Computer education"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bento-scrim" />
              <div className="absolute bottom-0 left-0 right-0 p-gutter-md">
                <h3 className="font-headline text-title-lg text-on-primary">Computer Education</h3>
              </div>
            </div>

            <div className="md:col-span-6 relative rounded-lg overflow-hidden h-56 md:h-60">
              <SafeImage
                src={IMAGES.eventCultural}
                alt="Creative and cultural activities"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bento-scrim" />
              <div className="absolute bottom-0 left-0 right-0 p-gutter-lg">
                <h3 className="font-headline text-title-lg text-on-primary">
                  Creative &amp; Cultural Activities
                </h3>
              </div>
            </div>

            <div className="md:col-span-6 relative rounded-lg overflow-hidden h-56 md:h-60">
              <SafeImage
                src={IMAGES.aboutActivity}
                alt="Collaborative learning"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bento-scrim" />
              <div className="absolute bottom-0 left-0 right-0 p-gutter-lg">
                <h3 className="font-headline text-title-lg text-on-primary">Collaborative Learning</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Our Educators */}
      <section className="bg-surface-warm text-on-surface py-section-sm md:py-section-lg">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-center">
          <div className="md:col-span-7 rounded-lg overflow-hidden">
            <SafeImage
              src={IMAGES.teachersGroup}
              alt="Group photograph placeholder of Raj Public School teachers"
              className="w-full h-64 md:h-80 object-cover"
            />
          </div>
          <div className="md:col-span-5 flex flex-col items-start gap-gutter-md">
            <div className="inline-flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                diversity_3
              </span>
              <span className="font-label text-label-md text-on-surface-variant">Our Faculty</span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Dedicated educators. Inspired learners.
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Behind every confident student is a team of experienced, supportive, and passionate
              teachers who listen closely, mentor patiently, and make learning meaningful every day.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('teachers')}
              className="w-full sm:w-auto inline-flex items-center justify-between sm:justify-start gap-gutter-sm bg-accent text-on-accent font-label text-label-lg pl-gutter-lg pr-gutter-sm py-gutter-sm rounded-full transition-colors duration-state-change hover:bg-accent-soft"
            >
              <span>Meet Our Teachers</span>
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

      {/* Admission Call to Action */}
      <section className="relative bg-primary text-on-primary py-section-sm md:py-section-lg overflow-hidden">
        <svg
          className="hidden md:block absolute -left-24 -top-24 w-96 h-96 text-accent/10 pointer-events-none"
          viewBox="0 0 200 200"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="100" cy="100" r="88" stroke="currentColor" strokeWidth="1" />
          <circle cx="100" cy="100" r="64" stroke="currentColor" strokeWidth="1" />
        </svg>

        <div className="relative max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-center">
          <div className="md:col-span-7 flex flex-col items-start gap-gutter-md md:gap-gutter-lg order-2 md:order-1">
            <div className="inline-flex items-center gap-gutter-sm bg-primary-container border border-on-primary/20 px-gutter-md py-gutter-xs rounded-full">
              <span className="w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
              <span className="font-label text-label-md text-on-primary">Admissions Open 2027–28</span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-primary text-balance">
              Give your child the foundation for a brighter future.
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-on-primary-container max-w-xl text-pretty">
              Become a part of the Raj Public School community.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-gutter-sm md:gap-gutter-md w-full sm:w-auto">
              <button
                type="button"
                onClick={() => onNavigate('admission', 'enquiry-form')}
                className="w-full sm:w-auto inline-flex items-center justify-between sm:justify-start gap-gutter-sm bg-accent text-on-accent font-label text-label-lg pl-gutter-lg pr-gutter-sm py-gutter-sm rounded-full transition-colors duration-state-change hover:bg-accent-soft"
              >
                <span>Apply for Admission</span>
                <span
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-on-primary"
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
                className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm bg-primary-container text-on-primary border border-on-primary/25 font-label text-label-lg px-gutter-lg py-gutter-md rounded-full transition-colors duration-state-change hover:bg-primary"
              >
                <span className="material-symbols-outlined text-accent text-title-md" aria-hidden="true">
                  chat
                </span>
                <span>Enquire on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-5 order-1 md:order-2">
            <div className="rounded-lg overflow-hidden border border-on-primary/15">
              <SafeImage
                src={IMAGES.ctaStudentPortrait}
                alt="Smiling Raj Public School student holding books"
                className="w-full h-56 md:h-80 object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
