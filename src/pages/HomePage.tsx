import { SafeImage } from '../components/SafeImage';
import { IMAGES, PageRoute, SCHOOL_INFO } from '../data/schoolData';

interface HomePageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <>
      {/* Full-Width Hero Section */}
      <section className="relative bg-primary text-on-primary overflow-hidden">
        <div className="md:hidden h-72 w-full" aria-hidden="true" />
        <div className="absolute inset-x-0 top-0 h-72 md:inset-0 md:h-full pointer-events-none">
          <SafeImage
            src={IMAGES.schoolBuilding}
            alt="Raj Public School building"
            loading="eager"
            fetchPriority="high"
            className="w-full h-full object-cover object-center md:object-[center_55%]"
          />
          <div className="home-building-scrim absolute inset-0 hero-scrim-mobile md:hidden" />
          <div className="absolute inset-0 hero-scrim hidden md:block" />
        </div>

        <div className="relative max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg pb-section-sm pt-0 md:py-section-lg -mt-gutter-xl md:mt-0 md:min-h-[600px] flex items-center">
          <div className="max-w-2xl flex flex-col items-start gap-gutter-md md:gap-gutter-lg w-full">
            <div className="inline-flex items-center gap-gutter-sm bg-primary-container border border-on-primary/20 px-gutter-md py-gutter-xs rounded-full">
              <span className="w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
              <span className="font-label text-label-sm md:text-label-md text-on-primary">
                Education • Excellence • Values
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary text-balance uppercase">
              SHAPING MINDS, BUILDING A <span className="text-accent">BRIGHTER FUTURE.</span>
            </h1>

            <p className="font-body text-body-md md:text-body-lg text-on-primary-container max-w-xl text-pretty">
              At Raj Public School, we inspire young minds through quality education, strong values,
              innovative learning, and opportunities for holistic development.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-gutter-sm md:gap-gutter-md pt-gutter-xs md:pt-gutter-sm w-full sm:w-auto">
              <button
                type="button"
                onClick={() => onNavigate('admission', 'enquiry-form')}
                className="w-full sm:w-auto inline-flex items-center justify-between sm:justify-start gap-gutter-sm bg-accent text-on-accent font-label text-label-lg pl-gutter-lg pr-gutter-sm py-gutter-sm rounded-full transition-colors duration-state-change ease-state-change hover:bg-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-primary"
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
                href="#about"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm bg-primary-container text-on-primary border border-on-primary/25 font-label text-label-lg px-gutter-lg py-gutter-md rounded-full transition-colors duration-state-change ease-state-change hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span>Explore Our School</span>
              </a>

              <a
                href={SCHOOL_INFO.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:inline-flex items-center gap-gutter-sm pl-gutter-sm pr-gutter-md py-gutter-xs rounded-full hover:bg-primary-container transition-colors duration-state-change"
              >
                <span
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-accent text-on-accent"
                  aria-hidden="true"
                >
                  <span className="material-symbols-outlined text-title-md">chat</span>
                </span>
                <span className="flex flex-col text-left">
                  <span className="font-label text-label-sm text-accent uppercase">
                    WhatsApp Enquiry
                  </span>
                  <span className="font-label text-label-md text-on-primary tabular-nums">
                    {SCHOOL_INFO.whatsappDisplay}
                  </span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Raj Public School */}
      <section className="bg-surface-warm text-on-surface py-section-sm md:py-section-lg">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md md:gap-gutter-xl items-end mb-gutter-xl md:mb-section-sm">
            <div className="md:col-span-7 flex flex-col gap-gutter-sm">
              <div className="inline-flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                  verified
                </span>
                <span className="font-label text-label-md text-on-surface-variant">Our Approach</span>
              </div>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Building strong foundations for lifelong success.
              </h2>
            </div>
            <div className="md:col-span-5">
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                We pair structured academic rigor with caring mentorship and co-curricular discovery,
                helping every student grow with confidence and character.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
            {/* Card 1: White */}
            <article className="h-full bg-surface text-on-surface rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg md:gap-gutter-xl border border-outline-variant/40">
              <div className="flex flex-col gap-gutter-md">
                <div className="w-12 h-12 rounded-full bg-surface-warm flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-headline-sm md:text-headline-md" aria-hidden="true">
                    school
                  </span>
                </div>
                <h3 className="font-headline text-headline-sm text-on-surface">Academic Excellence</h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  Focused learning and strong academic foundations built through clarity, curiosity,
                  and consistent guidance.
                </p>
              </div>
              <footer>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-gutter-sm bg-surface-warm text-on-surface font-label text-label-md pl-gutter-md pr-gutter-sm py-gutter-sm rounded-full transition-colors duration-state-change hover:bg-surface-container"
                >
                  <span>Explore More</span>
                  <span
                    className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary text-on-primary"
                    aria-hidden="true"
                  >
                    <span className="material-symbols-outlined text-body-sm">
                      keyboard_double_arrow_right
                    </span>
                  </span>
                </button>
              </footer>
            </article>

            {/* Card 2: Lime Green */}
            <article className="h-full bg-accent text-on-accent rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg md:gap-gutter-xl">
              <div className="flex flex-col gap-gutter-md">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-on-accent">
                  <span className="material-symbols-outlined text-headline-sm md:text-headline-md" aria-hidden="true">
                    co_present
                  </span>
                </div>
                <h3 className="font-headline text-headline-sm text-on-accent">Experienced Teachers</h3>
                <p className="font-body text-body-md text-on-accent/90">
                  Dedicated educators who inspire every student with personal attention, warmth, and
                  subject mastery.
                </p>
              </div>
              <footer>
                <button
                  type="button"
                  onClick={() => onNavigate('teachers')}
                  className="inline-flex items-center gap-gutter-sm bg-primary text-on-primary font-label text-label-md pl-gutter-md pr-gutter-sm py-gutter-sm rounded-full transition-colors duration-state-change hover:bg-primary-container"
                >
                  <span>Explore More</span>
                  <span
                    className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-accent text-on-accent"
                    aria-hidden="true"
                  >
                    <span className="material-symbols-outlined text-body-sm">
                      keyboard_double_arrow_right
                    </span>
                  </span>
                </button>
              </footer>
            </article>

            {/* Card 3: Deep Forest Teal */}
            <article className="h-full bg-primary text-on-primary rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg md:gap-gutter-xl">
              <div className="flex flex-col gap-gutter-md">
                <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center text-accent">
                  <span className="material-symbols-outlined text-headline-sm md:text-headline-md" aria-hidden="true">
                    emoji_events
                  </span>
                </div>
                <h3 className="font-headline text-headline-sm text-on-primary">Holistic Development</h3>
                <p className="font-body text-body-md text-on-primary-container">
                  Opportunities beyond the classroom across sports, arts, leadership, and values-based
                  community life.
                </p>
              </div>
              <footer>
                <button
                  type="button"
                  onClick={() => onNavigate('events')}
                  className="inline-flex items-center gap-gutter-sm bg-accent text-on-accent font-label text-label-md pl-gutter-md pr-gutter-sm py-gutter-sm rounded-full transition-colors duration-state-change hover:bg-accent-soft"
                >
                  <span>Explore More</span>
                  <span
                    className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary text-on-primary"
                    aria-hidden="true"
                  >
                    <span className="material-symbols-outlined text-body-sm">
                      keyboard_double_arrow_right
                    </span>
                  </span>
                </button>
              </footer>
            </article>
          </div>
        </div>
      </section>

      {/* About Our School Preview */}
      <section id="about" className="bg-surface text-on-surface py-section-sm md:py-section-lg">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-center">
          {/* Left Column: Visual Collage */}
          <div className="md:col-span-6 flex flex-col gap-gutter-md order-2 md:order-1">
            <div className="rounded-lg overflow-hidden">
              <SafeImage
                src={IMAGES.aboutClassroomLearning}
                alt="Students learning in a bright classroom at Raj Public School"
                className="w-full h-52 md:h-72 object-cover"
              />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-12 gap-gutter-md items-stretch">
              <div className="md:col-span-5 bg-accent text-on-accent rounded-lg p-gutter-md md:p-gutter-lg flex flex-col justify-between gap-gutter-sm md:gap-gutter-md">
                <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    auto_stories
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-label-lg md:text-title-lg text-on-accent">
                    Committed to Education
                  </h3>
                  <p className="font-body text-body-sm text-on-accent/90">
                    Nurturing curiosity, discipline, and lifelong values.
                  </p>
                </div>
              </div>
              <div className="md:col-span-7 rounded-lg overflow-hidden">
                <SafeImage
                  src={IMAGES.aboutActivity}
                  alt="Students participating in a hands-on school activity"
                  className="w-full h-36 md:h-48 object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Copy & Pillars */}
          <div className="md:col-span-6 flex flex-col items-start gap-gutter-lg order-1 md:order-2">
            <div className="flex flex-col gap-gutter-sm">
              <div className="inline-flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                  apartment
                </span>
                <span className="font-label text-label-md text-on-surface-variant">Who We Are</span>
              </div>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Empowering young minds for a successful tomorrow.
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Raj Public School is dedicated to creating a thoughtful, supportive environment where
                academic clarity meets character building. We guide students to think independently,
                act with integrity, and grow at their own pace.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm md:gap-gutter-md w-full">
              <div className="bg-surface-warm rounded-lg p-gutter-md flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">
                  verified_user
                </span>
                <span className="font-label text-label-lg text-on-surface">Quality Education</span>
              </div>
              <div className="bg-surface-warm rounded-lg p-gutter-md flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">
                  groups
                </span>
                <span className="font-label text-label-lg text-on-surface">Dedicated Faculty</span>
              </div>
              <div className="bg-surface-warm rounded-lg p-gutter-md flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">
                  psychology
                </span>
                <span className="font-label text-label-lg text-on-surface">
                  Student-Centered Learning
                </span>
              </div>
              <div className="bg-surface-warm rounded-lg p-gutter-md flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">
                  shield_with_heart
                </span>
                <span className="font-label text-label-lg text-on-surface">
                  Safe &amp; Supportive Environment
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="w-full sm:w-auto inline-flex items-center justify-between sm:justify-start gap-gutter-sm bg-accent text-on-accent font-label text-label-lg pl-gutter-lg pr-gutter-sm py-gutter-sm rounded-full transition-colors duration-state-change ease-state-change hover:bg-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span>More About Us</span>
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

      {/* School Facilities */}
      <section className="bg-surface-warm text-on-surface py-section-sm md:py-section-lg">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md md:gap-gutter-xl mb-gutter-xl md:mb-section-sm">
            <div className="max-w-xl flex flex-col gap-gutter-sm">
              <div className="inline-flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                  domain
                </span>
                <span className="font-label text-label-md text-on-surface-variant">
                  Campus Facilities • Sample Overview
                </span>
              </div>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                An environment designed for better learning.
              </h2>
            </div>
            <p className="font-body text-body-md text-on-surface-variant max-w-md">
              Thoughtfully planned spaces supporting classroom focus, digital literacy, reading habits,
              and active play.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md md:gap-gutter-lg items-stretch">
            {[
              {
                img: IMAGES.facilityClassrooms,
                alt: 'Modern school classrooms',
                title: 'Classrooms',
                desc: 'Bright, airy classrooms equipped for interactive daily instruction.',
              },
              {
                img: IMAGES.facilityComputer,
                alt: 'Computer education lab',
                title: 'Computer Education',
                desc: 'Dedicated computing stations building practical digital skills early.',
              },
              {
                img: IMAGES.facilityLibrary,
                alt: 'School library with bookshelves',
                title: 'Library',
                desc: 'Quiet reading corners stocked with curated books for every grade.',
              },
              {
                img: IMAGES.facilitySports,
                alt: 'School sports ground and activities',
                title: 'Sports & Activities',
                desc: 'Open grounds for athletics, team games, and physical wellness.',
              },
            ].map((facility) => (
              <article
                key={facility.title}
                className="h-full bg-surface rounded-lg overflow-hidden border border-outline-variant/40 flex flex-col"
              >
                <SafeImage src={facility.img} alt={facility.alt} className="w-full h-44 md:h-48 object-cover" />
                <div className="p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-xs flex-1">
                  <h3 className="font-headline text-title-lg text-on-surface">{facility.title}</h3>
                  <p className="font-body text-body-sm text-on-surface-variant">{facility.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Our Teachers Preview */}
      <section className="bg-surface text-on-surface py-section-sm md:py-section-lg">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md md:gap-gutter-xl mb-gutter-lg md:mb-section-sm">
            <div className="flex flex-col gap-gutter-sm">
              <div className="inline-flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                  diversity_3
                </span>
                <span className="font-label text-label-md text-on-surface-variant">Our Faculty</span>
              </div>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Educators who inspire excellence.
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('teachers')}
              className="hidden md:inline-flex items-center gap-gutter-sm bg-surface-warm text-on-surface border border-outline-variant font-label text-label-lg pl-gutter-lg pr-gutter-sm py-gutter-sm rounded-full transition-colors duration-state-change hover:bg-surface-container"
            >
              <span>View All Teachers</span>
              <span
                className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-primary text-on-primary"
                aria-hidden="true"
              >
                <span className="material-symbols-outlined text-body-sm">
                  keyboard_double_arrow_right
                </span>
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
            {[
              {
                name: 'Mrs. Sunita Sharma',
                role: 'Senior Mathematics Educator',
                img: 'https://lh3.googleusercontent.com/aida/ALJJyrCQjU9vHh3HFZ0-97iR4LdtGRpO8WIeP5W3e57lONFRE8mJx7zn_Lvjfinxw5-LRYtRV5sFltxc_y0e3LQnEAQIWLPxBj8-4-Qd0HadhIRQmEISjUVGk_Geyl6XtaMnh6ZRQ2jQqEyn7_VTJ-YiGAXp-VE5R2SPdo6LUcyMCNLhl3yStXAgIWI4UkZpL0cgLqHzFJCAQBfdJXQau4wPgnEZltNuE2PWPQFZvpmXhC-Nj6bV',
              },
              {
                name: 'Mr. Rajesh Verma',
                role: 'Science & Innovation Lead',
                img: 'https://lh3.googleusercontent.com/aida/ALJJyrDf_4JaITNXu0-iOimK14mTBBlRnO2ABIJH9zaX7hBc9EL-IeO0UoKxy2L-yUhprgUgZpYEwpWYyx-1KHxCuklikJDxoYxL5v9Fz-ux4hGzJ9VqDXTFuI3FbkiihOQaN2CiWf6H9zpHpGWWcZYZylqclOgJPQJWOkjo2o9QENGzIdyQkzlAwBTUBoUPxgLn3dVfaAEqdQ-gGUJhn0TBdSWv-v2Whyreo4rWQrrnQL7u38g9',
              },
              {
                name: 'Ms. Priya Nair',
                role: 'Primary Wing Coordinator',
                img: 'https://lh3.googleusercontent.com/aida/ALJJyrC2DfDoC76Hp_JW4P5Weypi3EC3ahtasdI8YOdHR5oY1EzYUkNC1nyOOSCWWZhrGnSRKlZogQnFwsSBv9z7a2wjlso3L7wJVKThahk-oJ814TPkuUTbsWdKINsJUnG1BTbnjgm5mCmnRN1DtO9j4833KJ1x3RqTGSTqsANhom5zwEIJXdk8fMOYvfAYSsaLjf9q4PqHUKZpbbh2ii-NWPKBZom2nPQEm4X_Lw099UHchnk',
              },
            ].map((teacher) => (
              <article
                key={teacher.name}
                onClick={() => onNavigate('teachers')}
                className="h-full bg-surface-warm rounded-lg overflow-hidden flex flex-col cursor-pointer transition-transform duration-state-change hover:-translate-y-0.5"
              >
                <SafeImage
                  src={teacher.img}
                  alt={`Teacher portrait — ${teacher.name}`}
                  className="w-full h-64 md:h-80 object-cover object-top"
                />
                <div className="p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-title-lg text-on-surface">{teacher.name}</h3>
                  <p className="font-label text-label-md text-on-surface-variant">{teacher.role}</p>
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onNavigate('teachers')}
            className="mt-gutter-lg md:hidden w-full inline-flex items-center justify-between bg-surface-warm text-on-surface border border-outline-variant font-label text-label-lg pl-gutter-lg pr-gutter-sm py-gutter-sm rounded-full"
          >
            <span>View All Teachers</span>
            <span
              className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-on-primary"
              aria-hidden="true"
            >
              <span className="material-symbols-outlined text-body-md">keyboard_double_arrow_right</span>
            </span>
          </button>
        </div>
      </section>

      {/* Latest Events Preview */}
      <section className="bg-surface-warm text-on-surface py-section-sm md:py-section-lg">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md md:gap-gutter-xl mb-gutter-lg md:mb-section-sm">
            <div className="flex flex-col gap-gutter-sm">
              <div className="inline-flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                  event
                </span>
                <span className="font-label text-label-md text-on-surface-variant">
                  Sample Events Preview
                </span>
              </div>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Life &amp; celebrations on campus.
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('events')}
              className="hidden md:inline-flex items-center gap-gutter-sm bg-surface text-on-surface border border-outline-variant font-label text-label-lg pl-gutter-lg pr-gutter-sm py-gutter-sm rounded-full transition-colors duration-state-change hover:bg-surface-container-low"
            >
              <span>View All Events</span>
              <span
                className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-primary text-on-primary"
                aria-hidden="true"
              >
                <span className="material-symbols-outlined text-body-sm">
                  keyboard_double_arrow_right
                </span>
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
            {[
              {
                img: IMAGES.eventAnnualDay,
                tag: 'Annual Day Celebration',
                title: 'Annual Day Showcase & Awards',
              },
              {
                img: IMAGES.eventSportsDay,
                tag: 'Sports Day',
                title: 'Inter-House Athletics Meet',
              },
              {
                img: IMAGES.eventCultural,
                tag: 'Cultural Activities',
                title: 'Heritage & Arts Festival',
              },
            ].map((ev) => (
              <article
                key={ev.title}
                className="h-full bg-surface rounded-lg overflow-hidden border border-outline-variant/40 flex flex-col"
              >
                <SafeImage src={ev.img} alt={`${ev.tag} sample event`} className="w-full h-48 md:h-56 object-cover" />
                <div className="p-gutter-md md:p-gutter-lg flex flex-col justify-between gap-gutter-sm md:gap-gutter-md flex-1">
                  <div className="flex flex-col gap-gutter-xs">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span className="bg-accent text-on-accent font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full">
                        {ev.tag}
                      </span>
                      <span className="font-label text-label-sm text-on-surface-variant">
                        Sample Date
                      </span>
                    </div>
                    <h3 className="font-headline text-title-lg text-on-surface pt-gutter-xs">
                      {ev.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('events')}
                    className="self-start inline-flex items-center gap-gutter-xs font-label text-label-md text-primary hover:underline"
                  >
                    <span>View Details</span>
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onNavigate('events')}
            className="mt-gutter-lg md:hidden w-full inline-flex items-center justify-between bg-surface text-on-surface border border-outline-variant font-label text-label-lg pl-gutter-lg pr-gutter-sm py-gutter-sm rounded-full"
          >
            <span>View All Events</span>
            <span
              className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-on-primary"
              aria-hidden="true"
            >
              <span className="material-symbols-outlined text-body-md">keyboard_double_arrow_right</span>
            </span>
          </button>
        </div>
      </section>

      {/* Admission CTA Section */}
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
            <div className="hidden md:inline-flex items-center gap-gutter-sm bg-primary-container border border-on-primary/20 px-gutter-md py-gutter-xs rounded-full">
              <span className="w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
              <span className="font-label text-label-md text-on-primary">Admissions Open 2027–28</span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-primary text-balance">
              Your child’s brighter future starts here.
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-on-primary-container max-w-xl text-pretty">
              Discover a learning environment where knowledge, confidence, and values grow together.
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
