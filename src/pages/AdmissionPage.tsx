import { FormEvent, useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import {
  ADMISSION_CONFIG,
  ADMISSION_FAQS,
  IMAGES,
  PageRoute,
  SCHOOL_INFO,
} from '../data/schoolData';

interface AdmissionPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const STREAM_OPTIONS = ADMISSION_CONFIG.streams;

export function AdmissionPage({ onNavigate }: AdmissionPageProps) {
  const [studentName, setStudentName] = useState('');
  const [parentName, setParentName] = useState('');
  const [parentMobile, setParentMobile] = useState('');
  const [classSeeking, setClassSeeking] = useState('');
  const [selectedStream, setSelectedStream] = useState('');
  const [academicSession, setAcademicSession] = useState('2027–28');
  const [additionalQuestions, setAdditionalQuestions] = useState('');
  const [consent, setConsent] = useState(false);

  const [errors, setErrors] = useState<{
    studentName?: boolean;
    name?: boolean;
    mobile?: boolean;
    classSeeking?: boolean;
    stream?: boolean;
    academicSession?: boolean;
    consent?: boolean;
  }>({});
  const [preparedLink, setPreparedLink] = useState<string | null>(null);
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const requiresStream = classSeeking === 'Class 11' || classSeeking === 'Class 12';

  const handleClassChange = (value: string) => {
    setClassSeeking(value);
    if (value !== 'Class 11' && value !== 'Class 12') {
      setSelectedStream('');
      setErrors((current) => ({ ...current, stream: false }));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedStudentName = studentName.trim();
    const trimmedName = parentName.trim();
    const digitsMobile = parentMobile.replace(/\D/g, '');
    const nextErrors = {
      studentName: !trimmedStudentName,
      name: !trimmedName,
      mobile: !/^[6-9]\d{9}$/.test(digitsMobile),
      classSeeking: !classSeeking,
      stream: requiresStream && !selectedStream,
      academicSession: !academicSession,
      consent: !consent,
    };
    setErrors(nextErrors);

    if (
      nextErrors.studentName ||
      nextErrors.name ||
      nextErrors.mobile ||
      nextErrors.classSeeking ||
      nextErrors.stream ||
      nextErrors.academicSession ||
      nextErrors.consent
    ) {
      setPreparedLink(null);
      setPreparedMessage(null);
      return;
    }

    const message =
      'Hello Raj Public School,\n' +
      'I would like to enquire about admission.\n\n' +
      '*ADMISSION ENQUIRY*\n' +
      `Student Name: ${trimmedStudentName}\n` +
      `Parent / Guardian Name: ${trimmedName}\n` +
      `Contact Number: ${digitsMobile}\n` +
      `Class Seeking Admission: ${classSeeking}\n` +
      (requiresStream ? `Stream: ${selectedStream}\n` : '') +
      `Academic Session: ${academicSession}\n` +
      `Additional Questions: ${additionalQuestions.trim() || 'None'}\n\n` +
      'Please share the admission process, availability, and fee details.\nThank you.';

    const url = `https://wa.me/${SCHOOL_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
    setPreparedMessage(message);
    setPreparedLink(url);
    setCopied(false);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopyMessage = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      {/* Admission Hero Section */}
      <section className="relative bg-primary text-on-primary overflow-hidden">
        <div className="md:hidden relative h-60 w-full">
          <SafeImage
            src={IMAGES.admissionHeroParents}
            alt="Cheerful Indian school students with their parents at Raj Public School campus"
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 hero-scrim-mobile" />
        </div>
        <div className="hidden md:block absolute inset-0">
          <SafeImage
            src={IMAGES.admissionHeroParents}
            alt="Cheerful Indian school students with their parents at Raj Public School campus"
            loading="eager"
            className="w-full h-full object-cover object-right"
          />
          <div className="absolute inset-0 hero-scrim" />
        </div>

        <div className="relative max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg min-h-[320px] md:min-h-[400px] py-section-sm flex items-center -mt-gutter-xl md:mt-0">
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
                <span className="font-label text-label-sm text-accent">Admission</span>
              </nav>
              <span className="bg-accent text-on-accent font-label text-label-sm px-gutter-md py-gutter-xs rounded-full">
                Admissions 2027–28
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary text-balance">
              A Brighter Future <span className="text-accent">Starts Here.</span>
            </h1>

            <p className="font-body text-body-md md:text-body-lg text-on-primary-container max-w-xl text-pretty">
              Begin your child&apos;s educational journey with Raj Public School, where learning,
              confidence, creativity, and strong values come together.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-gutter-sm md:gap-gutter-md pt-gutter-xs w-full sm:w-auto">
              <a
                href="#enquiry-form"
                className="w-full sm:w-auto inline-flex items-center justify-between sm:justify-start gap-gutter-sm bg-accent text-on-accent font-label text-label-lg pl-gutter-lg pr-gutter-sm py-gutter-sm rounded-full transition-colors duration-state-change hover:bg-accent-soft"
              >
                <span>Start Admission Enquiry</span>
                <span
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-on-primary"
                  aria-hidden="true"
                >
                  <span className="material-symbols-outlined text-body-md">
                    keyboard_double_arrow_right
                  </span>
                </span>
              </a>

              <a
                href={SCHOOL_INFO.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm bg-primary-container text-on-primary border border-on-primary/25 font-label text-label-lg px-gutter-lg py-gutter-md rounded-full transition-colors duration-state-change hover:bg-primary"
              >
                <span className="material-symbols-outlined text-accent text-title-md" aria-hidden="true">
                  chat
                </span>
                <span>Talk to Us on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Admission Introduction */}
      <section className="bg-surface-warm text-on-surface py-section-sm md:py-section-lg">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl md:gap-section-sm">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md md:gap-gutter-xl items-end">
            <div className="md:col-span-6 flex flex-col gap-gutter-sm">
              <div className="inline-flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                  verified
                </span>
                <span className="font-label text-label-md text-on-surface-variant">
                  Your Journey Begins
                </span>
              </div>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Take the first step towards a world of opportunities.
              </h2>
            </div>
            <div className="md:col-span-6">
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Parents can easily enquire about available classes, campus facilities, and admission
                steps directly through our admission team. Share your child&apos;s details below to
                start a personal conversation on WhatsApp.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
            <article className="bg-surface text-on-surface rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md border border-outline-variant/40">
              <div className="w-12 h-12 rounded-full bg-surface-warm text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                  school
                </span>
              </div>
              <h3 className="font-headline text-headline-sm text-on-surface">Quality Education</h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Structured, concept-focused instruction that builds strong academic clarity.
              </p>
            </article>

            <article className="bg-accent text-on-accent rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
              <div className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                  menu_book
                </span>
              </div>
              <h3 className="font-headline text-headline-sm text-on-accent">Supportive Learning</h3>
              <p className="font-body text-body-md text-on-accent/90">
                Warm, attentive educators who guide every learner at their own pace.
              </p>
            </article>

            <article className="bg-primary text-on-primary rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
              <div className="w-12 h-12 rounded-full bg-primary-container text-accent flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                  emoji_events
                </span>
              </div>
              <h3 className="font-headline text-headline-sm text-on-primary">
                Holistic Development
              </h3>
              <p className="font-body text-body-md text-on-primary-container">
                Balanced growth across academics, sports, arts, and strong moral values.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Simple Admission Process (4-Step Horizontal Timeline) */}
      <section className="bg-surface text-on-surface py-section-sm md:py-section-lg">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg">
          <div className="flex flex-col gap-gutter-sm mb-gutter-xl md:mb-section-sm max-w-xl">
            <div className="inline-flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                timeline
              </span>
              <span className="font-label text-label-md text-on-surface-variant">How It Works</span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Admission made simple.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md md:gap-gutter-lg relative">
            {[
              {
                num: '01',
                icon: 'edit_note',
                title: 'Fill the Enquiry Form',
                desc: 'Provide basic admission enquiry details.',
              },
              {
                num: '02',
                icon: 'chat',
                title: 'Connect on WhatsApp',
                desc: 'Review and send the prepared enquiry message to the school.',
              },
              {
                num: '03',
                icon: 'forum',
                title: 'School Consultation',
                desc: 'Discuss class availability, fees, and admission requirements with the school team.',
              },
              {
                num: '04',
                icon: 'task_alt',
                title: 'Complete Admission',
                desc: 'Visit the school and complete the official admission formalities.',
              },
            ].map((step) => (
              <article
                key={step.num}
                className="bg-surface-warm rounded-lg p-gutter-lg flex flex-col gap-gutter-md border border-outline-variant/40"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-headline-md text-primary tabular-nums">
                    {step.num}
                  </span>
                  <span className="w-10 h-10 rounded-full bg-accent text-on-accent flex items-center justify-center">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      {step.icon}
                    </span>
                  </span>
                </div>
                <h3 className="font-headline text-title-lg text-on-surface">{step.title}</h3>
                <p className="font-body text-body-sm text-on-surface-variant">{step.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Main Admission Enquiry Section */}
      <section id="enquiry-form" className="bg-surface-warm text-on-surface py-section-sm md:py-section-lg">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-stretch">
          {/* Left Column: Admission Assistance */}
          <aside className="lg:col-span-5 relative overflow-hidden bg-primary text-on-primary rounded-xl p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg shadow-[0_18px_50px_rgba(9,47,48,0.14)]">
            <div className="absolute -right-16 -top-16 w-44 h-44 rounded-full border border-accent/20" aria-hidden="true" />
            <div className="absolute -right-8 -top-8 w-28 h-28 rounded-full border border-accent/15" aria-hidden="true" />
            <div className="absolute right-8 top-16 w-14 h-14 rotate-12 rounded-lg bg-accent/5" aria-hidden="true" />
            <div className="flex flex-col gap-gutter-md">
              <span className="font-label text-label-md text-accent">We&apos;re Here to Help</span>
              <h2 className="font-headline text-headline-sm md:text-headline-md text-on-primary text-balance">
                Let&apos;s begin your child&apos;s journey.
              </h2>
              <p className="font-body text-body-sm text-on-primary-container text-pretty">
                Have questions about class availability or visiting our campus? Reach our admission
                desk directly using the details below.
              </p>

              <div className="flex flex-col gap-gutter-md pt-gutter-sm">
                <div className="flex items-start gap-gutter-sm">
                  <span className="material-symbols-outlined text-title-md text-accent shrink-0" aria-hidden="true">
                    call
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm text-on-primary-container">
                      Admission Helpline
                    </span>
                    <span className="font-body text-body-sm text-on-primary tabular-nums">
                      {SCHOOL_INFO.phoneDisplay}
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-gutter-sm">
                  <span className="material-symbols-outlined text-title-md text-accent shrink-0" aria-hidden="true">
                    chat
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm text-on-primary-container">
                      Official WhatsApp
                    </span>
                    <span className="font-body text-body-sm text-on-primary tabular-nums">
                      {SCHOOL_INFO.whatsappDisplay}
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-gutter-sm">
                  <span className="material-symbols-outlined text-title-md text-accent shrink-0" aria-hidden="true">
                    mail
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm text-on-primary-container">
                      School Email
                    </span>
                    <span className="font-body text-body-sm text-on-primary break-all">
                      {SCHOOL_INFO.email}
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-gutter-sm">
                  <span className="material-symbols-outlined text-title-md text-accent shrink-0" aria-hidden="true">
                    schedule
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm text-on-primary-container">
                      Office Hours
                    </span>
                    <span className="font-body text-body-sm text-on-primary">
                      {SCHOOL_INFO.officeHours}
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-gutter-sm">
                  <span className="material-symbols-outlined text-title-md text-accent shrink-0" aria-hidden="true">
                    location_on
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm text-on-primary-container">
                      School Address
                    </span>
                    <span className="font-body text-body-sm text-on-primary">
                      {SCHOOL_INFO.addressShort}
                    </span>
                  </div>
                </div>
              </div>

              <a
                href={SCHOOL_INFO.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-gutter-sm self-start inline-flex items-center gap-gutter-sm bg-accent text-on-accent font-label text-label-md pl-gutter-lg pr-gutter-sm py-gutter-sm rounded-full hover:bg-accent-soft transition-colors duration-state-change"
              >
                <span>Chat on WhatsApp</span>
                <span
                  className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-primary text-on-primary"
                  aria-hidden="true"
                >
                  <span className="material-symbols-outlined text-body-sm">chat</span>
                </span>
              </a>
            </div>

            <div className="rounded-lg overflow-hidden border border-on-primary/15">
              <SafeImage
                src={IMAGES.aboutCampusBuilding}
                alt="Raj Public School campus building"
                className="w-full h-44 object-cover"
              />
            </div>
          </aside>

          {/* Right Column: Admission Enquiry Form */}
          <div className="lg:col-span-7 bg-surface rounded-xl p-gutter-lg md:p-gutter-xl border border-outline-variant/40 flex flex-col justify-between gap-gutter-lg shadow-[0_18px_50px_rgba(9,47,48,0.08)]">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-sm md:text-headline-md text-on-surface">
                Admission Enquiry Form
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                Fill in the details below to connect with our admission team directly on WhatsApp.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-md">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="student-name" className="font-label text-label-md text-on-surface">
                    Student Full Name <span className="text-primary">*</span>
                  </label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-primary/65 text-title-md" aria-hidden="true">school</span>
                    <input
                      id="student-name"
                      name="studentName"
                      type="text"
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      required
                      placeholder="Enter student's full name"
                      className="admission-form-input w-full bg-surface-warm border border-outline-variant/60 rounded-lg pl-11 pr-gutter-md py-gutter-sm font-body text-body-md text-on-surface focus:outline-none"
                    />
                  </div>
                  {errors.studentName && (
                    <span className="font-label text-label-sm text-primary" role="alert">
                      Please enter the student&apos;s full name.
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="parent-name" className="font-label text-label-md text-on-surface">
                    Parent / Guardian Full Name <span className="text-primary">*</span>
                  </label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-primary/65 text-title-md" aria-hidden="true">person</span>
                    <input
                    id="parent-name"
                    name="parentName"
                    type="text"
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    required
                    placeholder="Enter full name"
                    className="admission-form-input w-full bg-surface-warm border border-outline-variant/60 rounded-lg pl-11 pr-gutter-md py-gutter-sm font-body text-body-md text-on-surface focus:outline-none"
                    />
                  </div>
                  {errors.name && (
                    <span className="font-label text-label-sm text-primary" role="alert">
                      Please enter the parent or guardian name.
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="parent-mobile" className="font-label text-label-md text-on-surface">
                    Parent / Guardian Mobile Number <span className="text-primary">*</span>
                  </label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-primary/65 text-title-md" aria-hidden="true">call</span>
                    <input
                    id="parent-mobile"
                    name="parentMobile"
                    type="tel"
                    value={parentMobile}
                    onChange={(e) => setParentMobile(e.target.value)}
                    required
                    placeholder="10-digit mobile number"
                    className="admission-form-input w-full bg-surface-warm border border-outline-variant/60 rounded-lg pl-11 pr-gutter-md py-gutter-sm font-body text-body-md text-on-surface tabular-nums focus:outline-none"
                    />
                  </div>
                  {errors.mobile && (
                    <span className="font-label text-label-sm text-primary" role="alert">
                      Please enter a valid 10-digit mobile number.
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="class-select" className="font-label text-label-md text-on-surface">
                    Class Seeking Admission <span className="text-primary">*</span>
                  </label>
                  <select
                    id="class-select"
                    name="classSeeking"
                    value={classSeeking}
                    onChange={(e) => handleClassChange(e.target.value)}
                    required
                    className="admission-form-input w-full bg-surface-warm border border-outline-variant/60 rounded-lg px-gutter-md py-gutter-sm font-body text-body-md text-on-surface focus:outline-none"
                  >
                    <option value="">Select class</option>
                    {ADMISSION_CONFIG.classes.map((cls) => (
                      <option key={cls} value={cls}>
                        {cls}
                      </option>
                    ))}
                  </select>
                  {errors.classSeeking && (
                    <span className="font-label text-label-sm text-primary" role="alert">
                      Please select a class.
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="session-select" className="font-label text-label-md text-on-surface">
                    Academic Session <span className="text-primary">*</span>
                  </label>
                  <select
                    id="session-select"
                    name="academicSession"
                    value={academicSession}
                    onChange={(e) => setAcademicSession(e.target.value)}
                    required
                    className="admission-form-input w-full bg-surface-warm border border-outline-variant/60 rounded-lg px-gutter-md py-gutter-sm font-body text-body-md text-on-surface focus:outline-none"
                  >
                    <option value="2027–28">2027–28</option>
                    <option value="2028–29">2028–29</option>
                  </select>
                  {errors.academicSession && (
                    <span className="font-label text-label-sm text-primary" role="alert">
                      Please select an academic session.
                    </span>
                  )}
                </div>
              </div>

              <div
                className={`grid transition-all duration-300 ease-out ${
                  requiresStream
                    ? 'grid-rows-[1fr] opacity-100 translate-y-0'
                    : 'grid-rows-[0fr] opacity-0 -translate-y-1 pointer-events-none'
                }`}
                aria-hidden={!requiresStream}
              >
                <div className="min-h-0 overflow-hidden">
                  {requiresStream && STREAM_OPTIONS.length > 0 && (
                    <div className="flex flex-col gap-gutter-xs pt-gutter-xs">
                      <label htmlFor="stream-select" className="font-label text-label-md text-on-surface">
                        Select Stream <span className="text-primary">*</span>
                      </label>
                      <select
                        id="stream-select"
                        name="selectedStream"
                        value={selectedStream}
                        onChange={(e) => setSelectedStream(e.target.value)}
                        required={requiresStream}
                        disabled={!requiresStream}
                        className="admission-form-input w-full bg-surface-warm border border-outline-variant/60 rounded-lg px-gutter-md py-gutter-sm font-body text-body-md text-on-surface focus:outline-none"
                      >
                        <option value="">Select stream</option>
                        {STREAM_OPTIONS.map((stream) => (
                          <option key={stream} value={stream}>
                            {stream}
                          </option>
                        ))}
                      </select>
                      {errors.stream && (
                        <span className="font-label text-label-sm text-primary" role="alert">
                          Please select a stream.
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="additional-questions"
                  className="font-label text-label-md text-on-surface"
                >
                  Additional Questions <span className="text-on-surface-variant">(Optional)</span>
                </label>
                <textarea
                  id="additional-questions"
                  name="additionalQuestions"
                  rows={3}
                  value={additionalQuestions}
                  onChange={(e) => setAdditionalQuestions(e.target.value)}
                  placeholder="Share any questions regarding school transport, campus visit, or curriculum..."
                  className="admission-form-input w-full resize-y bg-surface-warm border border-outline-variant/60 rounded-lg px-gutter-md py-gutter-md font-body text-body-md text-on-surface focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs pt-gutter-xs">
                <label className="inline-flex items-start gap-gutter-sm cursor-pointer">
                  <input
                    id="consent-checkbox"
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    required
                    className="mt-1 rounded-sm border-outline-variant text-primary focus:ring-accent"
                  />
                  <span className="font-body text-body-sm text-on-surface-variant">
                    I agree to share these enquiry details with Raj Public School through WhatsApp.{' '}
                    <span className="text-primary">*</span>
                  </span>
                </label>
                {errors.consent && (
                  <span className="font-label text-label-sm text-primary" role="alert">
                    Please confirm consent before opening WhatsApp.
                  </span>
                )}
              </div>

              <button
                type="submit"
                className="group w-full inline-flex items-center justify-center gap-gutter-sm bg-accent text-on-accent font-label text-label-lg px-gutter-xl py-gutter-md rounded-full transition-all duration-200 hover:bg-accent-soft hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  chat
                </span>
                <span>Send Admission Enquiry on WhatsApp</span>
                <span className="material-symbols-outlined text-title-md transition-transform group-hover:translate-x-1" aria-hidden="true">arrow_forward</span>
              </button>

              {preparedLink && preparedMessage && (
                <div
                  className="bg-surface-warm border border-primary/30 rounded-lg p-gutter-md flex flex-col gap-gutter-sm"
                  role="status"
                  aria-live="polite"
                >
                  <p className="font-label text-label-md text-primary">
                    Your enquiry is ready. Please review and send the message in WhatsApp.
                  </p>
                  <pre className="whitespace-pre-wrap font-body text-body-sm text-on-surface-variant bg-surface p-gutter-sm rounded border border-outline-variant/40">
                    {preparedMessage}
                  </pre>
                  <div className="flex flex-wrap items-center gap-gutter-sm">
                    <a
                      href={preparedLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-gutter-xs bg-primary text-on-primary font-label text-label-md px-gutter-md py-gutter-sm rounded-full hover:bg-primary-container transition-colors duration-state-change"
                    >
                      <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                        open_in_new
                      </span>
                      <span>Open WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center gap-gutter-xs bg-surface text-on-surface border border-outline-variant font-label text-label-md px-gutter-md py-gutter-sm rounded-full hover:bg-surface-container-low transition-colors duration-state-change"
                    >
                      <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                        content_copy
                      </span>
                      <span>{copied ? 'Copied' : 'Copy Message'}</span>
                    </button>
                  </div>
                </div>
              )}

              <p className="font-body text-body-sm text-on-surface-variant text-center">
                Your enquiry details are not stored on this website. WhatsApp will open with a
                prepared message for you to review and send.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Admission Information Cards */}
      <section className="bg-surface text-on-surface py-section-sm md:py-section-lg">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg">
          <div className="flex flex-col gap-gutter-sm mb-gutter-xl md:mb-section-sm max-w-2xl">
            <div className="inline-flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                info
              </span>
              <span className="font-label text-label-md text-on-surface-variant">
                Useful Information
              </span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Everything you need to get started.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
            <article className="bg-surface-warm text-on-surface rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg border border-outline-variant/40">
              <div className="flex flex-col gap-gutter-md">
                <div className="w-12 h-12 rounded-full bg-surface text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                    fact_check
                  </span>
                </div>
                <h3 className="font-headline text-headline-sm text-on-surface">
                  Admission Eligibility
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  Age criteria and grade-level placement guidelines are shared directly by our
                  admission team based on the academic session.
                </p>
              </div>
              <a
                href={`https://wa.me/${SCHOOL_INFO.whatsappNumber}?text=Hello%20Raj%20Public%20School%2C%20please%20share%20admission%20eligibility%20details.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs font-label text-label-md text-primary hover:underline"
              >
                <span>Ask on WhatsApp</span>
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  arrow_forward
                </span>
              </a>
            </article>

            <article className="bg-accent text-on-accent rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-md">
                <div className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                    description
                  </span>
                </div>
                <h3 className="font-headline text-headline-sm text-on-accent">
                  Required Documents
                </h3>
                <p className="font-body text-body-md text-on-accent/90">
                  Our office provides the exact checklist of documents needed at the time of school
                  visit and official admission formalities.
                </p>
              </div>
              <a
                href={`https://wa.me/${SCHOOL_INFO.whatsappNumber}?text=Hello%20Raj%20Public%20School%2C%20please%20share%20the%20required%20documents%20checklist.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs font-label text-label-md text-on-accent hover:underline"
              >
                <span>Ask on WhatsApp</span>
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  arrow_forward
                </span>
              </a>
            </article>

            <article className="bg-primary text-on-primary rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-md">
                <div className="w-12 h-12 rounded-full bg-primary-container text-accent flex items-center justify-center">
                  <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                    payments
                  </span>
                </div>
                <h3 className="font-headline text-headline-sm text-on-primary">Fee Information</h3>
                <p className="font-body text-body-md text-on-primary-container">
                  Connect with our admission desk on WhatsApp to receive the verified fee structure
                  for your child&apos;s class.
                </p>
              </div>
              <a
                href={`https://wa.me/${SCHOOL_INFO.whatsappNumber}?text=Hello%20Raj%20Public%20School%2C%20please%20share%20the%20fee%20structure%20details.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs font-label text-label-md text-accent hover:underline"
              >
                <span>Ask on WhatsApp</span>
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  arrow_forward
                </span>
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="bg-surface-warm text-on-surface py-section-sm md:py-section-lg">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-start">
          <div className="lg:col-span-5 flex flex-col items-start gap-gutter-md">
            <div className="inline-flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                help
              </span>
              <span className="font-label text-label-md text-on-surface-variant">
                Have Questions?
              </span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              We&apos;re here to make things easier.
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Find quick answers to common admission questions, or message our team directly for
              guidance.
            </p>
            <a
              href={`https://wa.me/${SCHOOL_INFO.whatsappNumber}?text=Hello%20Raj%20Public%20School%2C%20I%20have%20a%20question%20about%20admissions.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-sm bg-primary text-on-primary font-label text-label-lg pl-gutter-lg pr-gutter-sm py-gutter-sm rounded-full hover:bg-primary-container transition-colors duration-state-change"
            >
              <span>Message on WhatsApp</span>
              <span
                className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-accent text-on-accent"
                aria-hidden="true"
              >
                <span className="material-symbols-outlined text-body-md">chat</span>
              </span>
            </a>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
            {ADMISSION_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.q}
                  className="bg-surface rounded-lg border border-outline-variant/40 overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md text-left"
                  >
                    <span className="font-headline text-title-md text-on-surface">{faq.q}</span>
                    <span
                      className="material-symbols-outlined text-title-lg text-primary shrink-0"
                      aria-hidden="true"
                    >
                      {isOpen ? 'remove' : 'add'}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-gutter-lg pb-gutter-md font-body text-body-sm text-on-surface-variant">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final Admission CTA */}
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
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-primary text-balance">
              Every great journey begins with a single step.
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-on-primary-container max-w-xl text-pretty">
              Connect with Raj Public School and discover the possibilities for your child&apos;s
              education.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-gutter-sm md:gap-gutter-md w-full sm:w-auto">
              <a
                href="#enquiry-form"
                className="w-full sm:w-auto inline-flex items-center justify-between sm:justify-start gap-gutter-sm bg-accent text-on-accent font-label text-label-lg pl-gutter-lg pr-gutter-sm py-gutter-sm rounded-full hover:bg-accent-soft transition-colors duration-state-change"
              >
                <span>Start Admission Enquiry</span>
                <span
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-on-primary"
                  aria-hidden="true"
                >
                  <span className="material-symbols-outlined text-body-md">
                    keyboard_double_arrow_right
                  </span>
                </span>
              </a>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm bg-primary-container text-on-primary border border-on-primary/25 font-label text-label-lg px-gutter-lg py-gutter-md rounded-full hover:bg-primary transition-colors duration-state-change"
              >
                <span>Contact Our School</span>
              </button>
            </div>
          </div>

          <div className="md:col-span-5 order-1 md:order-2">
            <div className="rounded-lg overflow-hidden border border-on-primary/15">
              <SafeImage
                src={IMAGES.ctaStudentPortrait}
                alt="Smiling Raj Public School student"
                className="w-full h-56 md:h-80 object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
