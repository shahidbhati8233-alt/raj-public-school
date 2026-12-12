import { FormEvent, useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import { CONTACT_FAQS, IMAGES, PageRoute, SCHOOL_INFO } from '../data/schoolData';

interface ContactPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const ENQUIRY_TYPES = [
  'Admission Enquiry',
  'Fee Information',
  'Academic Information',
  'School Visit',
  'General Enquiry',
  'Other',
];

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [fullName, setFullName] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [enquiryType, setEnquiryType] = useState('');
  const [messageText, setMessageText] = useState('');
  const [consent, setConsent] = useState(false);

  const [errors, setErrors] = useState<{
    name?: boolean;
    mobile?: boolean;
    type?: boolean;
    msg?: boolean;
    consent?: boolean;
  }>({});
  const [preparedLink, setPreparedLink] = useState<string | null>(null);
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const digitsMobile = contactNumber.replace(/\D/g, '');
    const trimmedMsg = messageText.trim();

    const nextErrors = {
      name: !trimmedName,
      mobile: digitsMobile.length < 10,
      type: !enquiryType,
      msg: !trimmedMsg,
      consent: !consent,
    };
    setErrors(nextErrors);

    if (
      nextErrors.name ||
      nextErrors.mobile ||
      nextErrors.type ||
      nextErrors.msg ||
      nextErrors.consent
    ) {
      setPreparedLink(null);
      setPreparedMessage(null);
      return;
    }

    const message =
      'Hello Raj Public School,\n' +
      'I would like to contact your school regarding an enquiry.\n\n' +
      'CONTACT ENQUIRY\n' +
      `Name: ${trimmedName}\n` +
      `Contact Number: ${digitsMobile}\n` +
      `Enquiry Type: ${enquiryType}\n` +
      `Message: ${trimmedMsg}\n\n` +
      'Thank you.';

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
      {/* Contact Page Hero */}
      <section className="relative bg-primary text-on-primary overflow-hidden">
        <div className="md:hidden relative h-60 w-full">
          <SafeImage
            src={IMAGES.contactHeroReception}
            alt="Welcoming reception and entrance of Raj Public School"
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 hero-scrim-mobile" />
        </div>
        <div className="hidden md:block absolute inset-0">
          <SafeImage
            src={IMAGES.contactHeroReception}
            alt="Welcoming reception and entrance of Raj Public School"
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
                <span className="font-label text-label-sm text-accent">Contact Us</span>
              </nav>
              <span className="font-label text-label-md text-on-primary-container">
                Let&apos;s Connect
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary text-balance">
              We&apos;re Here <span className="text-accent">To Help You.</span>
            </h1>

            <p className="font-body text-body-md md:text-body-lg text-on-primary-container max-w-xl text-pretty">
              Have questions about admissions, academics, or school life? Our team is here to guide
              and assist you.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-gutter-sm md:gap-gutter-md pt-gutter-xs w-full sm:w-auto">
              <a
                href={`https://wa.me/${SCHOOL_INFO.whatsappNumber}?text=Hello%20Raj%20Public%20School%2C%20I%20would%20like%20to%20connect%20with%20your%20team.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-between sm:justify-start gap-gutter-sm bg-accent text-on-accent font-label text-label-lg pl-gutter-lg pr-gutter-sm py-gutter-sm rounded-full hover:bg-accent-soft transition-colors duration-state-change"
              >
                <span>Chat on WhatsApp</span>
                <span
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-on-primary"
                  aria-hidden="true"
                >
                  <span className="material-symbols-outlined text-body-md">chat</span>
                </span>
              </a>

              <a
                href="#contact-details"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm bg-primary-container text-on-primary border border-on-primary/25 font-label text-label-lg px-gutter-lg py-gutter-md rounded-full hover:bg-primary transition-colors duration-state-change"
              >
                <span>Explore Contact Details</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information Cards (4-Column Grid) */}
      <section className="bg-surface-warm text-on-surface py-section-sm md:py-section-lg">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg">
          <div className="flex flex-col gap-gutter-sm mb-gutter-xl md:mb-section-sm max-w-xl">
            <div className="inline-flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                support_agent
              </span>
              <span className="font-label text-label-md text-on-surface-variant">Get in Touch</span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Connecting with us is simple.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md md:gap-gutter-lg items-stretch">
            {/* Card 1: Call Us (White) */}
            <article className="h-full bg-surface text-on-surface rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg border border-outline-variant/40">
              <div className="flex flex-col gap-gutter-sm">
                <div className="w-12 h-12 rounded-full bg-surface-warm text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                    call
                  </span>
                </div>
                <h3 className="font-headline text-title-lg text-on-surface">Telephone</h3>
                <p className="font-label text-label-md text-primary tabular-nums">
                  {SCHOOL_INFO.phoneDisplay}
                </p>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Official telephone details can be confirmed by the school office.
                </p>
              </div>
              <a
                href={SCHOOL_INFO.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start inline-flex items-center gap-gutter-sm bg-surface-warm text-on-surface font-label text-label-md pl-gutter-md pr-gutter-sm py-gutter-sm rounded-full hover:bg-surface-container transition-colors duration-state-change"
              >
                <span>Enquire via WhatsApp</span>
                <span
                  className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary text-on-primary"
                  aria-hidden="true"
                >
                  <span className="material-symbols-outlined text-body-sm">
                    keyboard_double_arrow_right
                  </span>
                </span>
              </a>
            </article>

            {/* Card 2: WhatsApp Us (Lime Green) */}
            <article className="h-full bg-accent text-on-accent rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <div className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                    chat
                  </span>
                </div>
                <h3 className="font-headline text-title-lg text-on-accent">WhatsApp Us</h3>
                <p className="font-label text-label-md text-on-accent tabular-nums">
                  {SCHOOL_INFO.whatsappDisplay}
                </p>
                <p className="font-body text-body-sm text-on-accent/90">
                  Message our admission and enquiry desk directly.
                </p>
              </div>
              <a
                href={`https://wa.me/${SCHOOL_INFO.whatsappNumber}?text=Hello%20Raj%20Public%20School%2C%20I%20have%20an%20enquiry.`}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start inline-flex items-center gap-gutter-sm bg-primary text-on-primary font-label text-label-md pl-gutter-md pr-gutter-sm py-gutter-sm rounded-full hover:bg-primary-container transition-colors duration-state-change"
              >
                <span>Start Conversation</span>
                <span
                  className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-accent text-on-accent"
                  aria-hidden="true"
                >
                  <span className="material-symbols-outlined text-body-sm">
                    keyboard_double_arrow_right
                  </span>
                </span>
              </a>
            </article>

            {/* Card 3: Email Us (Deep Forest Teal) */}
            <article className="h-full bg-primary text-on-primary rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <div className="w-12 h-12 rounded-full bg-primary-container text-accent flex items-center justify-center">
                  <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                    mail
                  </span>
                </div>
                <h3 className="font-headline text-title-lg text-on-primary">Email Us</h3>
                <p className="font-label text-label-sm text-accent break-all">{SCHOOL_INFO.email}</p>
                <p className="font-body text-body-sm text-on-primary-container">
                  Write to our administrative team for official queries.
                </p>
              </div>
              <a
                href={`mailto:${SCHOOL_INFO.email}`}
                className="self-start inline-flex items-center gap-gutter-sm bg-accent text-on-accent font-label text-label-md pl-gutter-md pr-gutter-sm py-gutter-sm rounded-full hover:bg-accent-soft transition-colors duration-state-change"
              >
                <span>Send Email</span>
                <span
                  className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary text-on-primary"
                  aria-hidden="true"
                >
                  <span className="material-symbols-outlined text-body-sm">
                    keyboard_double_arrow_right
                  </span>
                </span>
              </a>
            </article>

            {/* Card 4: Visit Our School (White) */}
            <article className="h-full bg-surface text-on-surface rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg border border-outline-variant/40">
              <div className="flex flex-col gap-gutter-sm">
                <div className="w-12 h-12 rounded-full bg-surface-warm text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                    location_on
                  </span>
                </div>
                <h3 className="font-headline text-title-lg text-on-surface">Visit Our School</h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {SCHOOL_INFO.address}
                </p>
              </div>
              <a
                href={SCHOOL_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start inline-flex items-center gap-gutter-sm bg-surface-warm text-on-surface font-label text-label-md pl-gutter-md pr-gutter-sm py-gutter-sm rounded-full hover:bg-surface-container transition-colors duration-state-change"
              >
                <span>Get Directions</span>
                <span
                  className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary text-on-primary"
                  aria-hidden="true"
                >
                  <span className="material-symbols-outlined text-body-sm">
                    keyboard_double_arrow_right
                  </span>
                </span>
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section id="contact-details" className="bg-surface text-on-surface py-section-sm md:py-section-lg">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-start">
          {/* Left Column: Contact Information */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <div className="inline-flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                  forum
                </span>
                <span className="font-label text-label-md text-on-surface-variant">
                  We&apos;d Love to Hear From You
                </span>
              </div>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Let&apos;s start a conversation.
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Parents and families are welcome to contact Raj Public School for admission
                enquiries, academic information, scheduled campus visits, and general assistance.
              </p>
            </div>

            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-start gap-gutter-sm">
                <span className="material-symbols-outlined text-title-md text-primary shrink-0" aria-hidden="true">
                  school
                </span>
                <div>
                  <span className="font-label text-label-sm text-on-surface-variant block">
                    School Name
                  </span>
                  <span className="font-headline text-title-md text-on-surface">
                    {SCHOOL_INFO.name}
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-gutter-sm">
                <span className="material-symbols-outlined text-title-md text-primary shrink-0" aria-hidden="true">
                  location_on
                </span>
                <div>
                  <span className="font-label text-label-sm text-on-surface-variant block">
                    Official Address
                  </span>
                  <span className="font-body text-body-sm text-on-surface">
                    {SCHOOL_INFO.addressShort}
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-gutter-sm">
                <span className="material-symbols-outlined text-title-md text-primary shrink-0" aria-hidden="true">
                  call
                </span>
                <div>
                  <span className="font-label text-label-sm text-on-surface-variant block">
                    Telephone
                  </span>
                  <span className="font-body text-body-sm text-on-surface tabular-nums">
                    {SCHOOL_INFO.phoneDisplay}
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-gutter-sm">
                <span className="material-symbols-outlined text-title-md text-primary shrink-0" aria-hidden="true">
                  chat
                </span>
                <div>
                  <span className="font-label text-label-sm text-on-surface-variant block">
                    Official WhatsApp
                  </span>
                  <a
                    href={`https://wa.me/${SCHOOL_INFO.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-body-sm text-on-surface tabular-nums hover:underline"
                  >
                    {SCHOOL_INFO.whatsappDisplay}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-gutter-sm">
                <span className="material-symbols-outlined text-title-md text-primary shrink-0" aria-hidden="true">
                  mail
                </span>
                <div>
                  <span className="font-label text-label-sm text-on-surface-variant block">
                    Email Address
                  </span>
                  <a
                    href={`mailto:${SCHOOL_INFO.email}`}
                    className="font-body text-body-sm text-on-surface hover:underline break-all"
                  >
                    {SCHOOL_INFO.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-gutter-sm">
                <span className="material-symbols-outlined text-title-md text-primary shrink-0" aria-hidden="true">
                  schedule
                </span>
                <div>
                  <span className="font-label text-label-sm text-on-surface-variant block">
                    Office Hours
                  </span>
                  <span className="font-body text-body-sm text-on-surface">
                    {SCHOOL_INFO.officeHours}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-lg overflow-hidden">
              <SafeImage
                src={IMAGES.contactHeroReception}
                alt="Raj Public School reception"
                className="w-full h-48 object-cover"
              />
            </div>
          </div>

          {/* Right Column: Contact Enquiry Form */}
          <div
            id="contact-form-section"
            className="lg:col-span-7 bg-surface-warm rounded-lg p-gutter-lg md:p-gutter-xl border border-outline-variant/40 flex flex-col gap-gutter-lg"
          >
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-sm md:text-headline-md text-on-surface">
                Send Us an Enquiry
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                Fill in the details below and connect with our school team directly through WhatsApp.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-md">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="full-name" className="font-label text-label-md text-on-surface">
                    Full Name <span className="text-primary">*</span>
                  </label>
                  <input
                    id="full-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                    placeholder="Enter your full name"
                    className="bg-surface border border-outline-variant/60 rounded px-gutter-md py-gutter-sm font-body text-body-md text-on-surface focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent"
                  />
                  {errors.name && (
                    <span className="font-label text-label-sm text-primary" role="alert">
                      Please enter your full name.
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="contact-number"
                    className="font-label text-label-md text-on-surface"
                  >
                    Contact Number <span className="text-primary">*</span>
                  </label>
                  <input
                    id="contact-number"
                    type="tel"
                    value={contactNumber}
                    onChange={(e) => setContactNumber(e.target.value)}
                    required
                    placeholder="10-digit mobile number"
                    className="bg-surface border border-outline-variant/60 rounded px-gutter-md py-gutter-sm font-body text-body-md text-on-surface tabular-nums focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent"
                  />
                  {errors.mobile && (
                    <span className="font-label text-label-sm text-primary" role="alert">
                      Please enter a valid 10-digit contact number.
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="enquiry-type" className="font-label text-label-md text-on-surface">
                  Enquiry Type <span className="text-primary">*</span>
                </label>
                <select
                  id="enquiry-type"
                  value={enquiryType}
                  onChange={(e) => setEnquiryType(e.target.value)}
                  required
                  className="bg-surface border border-outline-variant/60 rounded px-gutter-md py-gutter-sm font-body text-body-md text-on-surface focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent"
                >
                  <option value="">Select enquiry type</option>
                  {ENQUIRY_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                {errors.type && (
                  <span className="font-label text-label-sm text-primary" role="alert">
                    Please select an enquiry type.
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="your-message" className="font-label text-label-md text-on-surface">
                  Your Message <span className="text-primary">*</span>
                </label>
                <textarea
                  id="your-message"
                  rows={4}
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  required
                  placeholder="Write your message or question for Raj Public School..."
                  className="bg-surface border border-outline-variant/60 rounded px-gutter-md py-gutter-sm font-body text-body-md text-on-surface focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent"
                />
                {errors.msg && (
                  <span className="font-label text-label-sm text-primary" role="alert">
                    Please enter your message.
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label className="inline-flex items-start gap-gutter-sm cursor-pointer">
                  <input
                    id="contact-consent-checkbox"
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    required
                    className="mt-1 rounded-sm border-outline-variant text-primary focus:ring-accent"
                  />
                  <span className="font-body text-body-sm text-on-surface-variant">
                    I agree to share my enquiry details with Raj Public School through WhatsApp.{' '}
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
                className="w-full inline-flex items-center justify-center gap-gutter-sm bg-accent text-on-accent font-label text-label-lg px-gutter-xl py-gutter-md rounded-full hover:bg-accent-soft transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  chat
                </span>
                <span>Send Message on WhatsApp</span>
              </button>

              {preparedLink && preparedMessage && (
                <div
                  className="bg-surface border border-primary/30 rounded-lg p-gutter-md flex flex-col gap-gutter-sm"
                  role="status"
                  aria-live="polite"
                >
                  <p className="font-label text-label-md text-primary">
                    Your enquiry is ready. Please review and send the message in WhatsApp.
                  </p>
                  <pre className="whitespace-pre-wrap font-body text-body-sm text-on-surface-variant bg-surface-warm p-gutter-sm rounded border border-outline-variant/40">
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
                      className="inline-flex items-center gap-gutter-xs bg-surface-warm text-on-surface border border-outline-variant font-label text-label-md px-gutter-md py-gutter-sm rounded-full hover:bg-surface-container transition-colors duration-state-change"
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
                Your information is not stored on this website. You can review and send your
                prepared message through WhatsApp.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* School Location Section */}
      <section className="bg-surface-warm text-on-surface py-section-sm md:py-section-lg">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg">
          <div className="flex flex-col gap-gutter-sm mb-gutter-xl md:mb-section-sm max-w-xl">
            <div className="inline-flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                map
              </span>
              <span className="font-label text-label-md text-on-surface-variant">Find Us</span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Come and visit our campus.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md md:gap-gutter-lg items-stretch">
            {/* Left: Configurable Campus Map Card */}
            <div className="lg:col-span-7 bg-surface rounded-lg border border-outline-variant/40 overflow-hidden relative min-h-[280px] md:min-h-[380px] flex items-center justify-center p-gutter-md">
              <svg
                className="absolute inset-0 w-full h-full text-outline-variant/30"
                viewBox="0 0 600 400"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M0 100 H600 M0 200 H600 M0 300 H600 M120 0 V400 M260 0 V400 M420 0 V400"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M80 40 L540 350"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
              <div className="relative bg-surface-warm border border-outline-variant/50 rounded-lg p-gutter-lg flex flex-col items-center gap-gutter-sm text-center max-w-xs">
                <div className="w-12 h-12 rounded-full bg-primary text-accent flex items-center justify-center">
                  <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                    location_on
                  </span>
                </div>
                <span className="font-headline text-title-lg text-on-surface">
                  {SCHOOL_INFO.name}
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  Configurable Google Maps Embed Placeholder — Replace with verified campus
                  coordinates.
                </span>
              </div>
            </div>

            {/* Right: Deep Forest Teal Location Card */}
            <div className="lg:col-span-5 bg-primary text-on-primary rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-md">
                <h3 className="font-headline text-headline-sm text-on-primary">{SCHOOL_INFO.name}</h3>
                <div className="flex flex-col gap-gutter-sm font-body text-body-sm text-on-primary-container">
                  <p>
                    <strong className="text-on-primary">Address:</strong> {SCHOOL_INFO.address}
                  </p>
                  <p>
                    <strong className="text-on-primary">Landmark:</strong> {SCHOOL_INFO.landmark}
                  </p>
                  <p>
                    <strong className="text-on-primary">Contact:</strong> {SCHOOL_INFO.phoneDisplay}{' '}
                    (Placeholder)
                  </p>
                  <p>
                    <strong className="text-on-primary">Office Hours:</strong>{' '}
                    {SCHOOL_INFO.officeHours} (Placeholder)
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-sm">
                <a
                  href={SCHOOL_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-sm bg-accent text-on-accent font-label text-label-md pl-gutter-lg pr-gutter-sm py-gutter-sm rounded-full hover:bg-accent-soft transition-colors duration-state-change"
                >
                  <span>Get Directions</span>
                  <span
                    className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-primary text-on-primary"
                    aria-hidden="true"
                  >
                    <span className="material-symbols-outlined text-body-sm">directions</span>
                  </span>
                </a>
                <a
                  href="#contact-form-section"
                  className="inline-flex items-center gap-gutter-sm bg-primary-container text-on-primary border border-on-primary/25 font-label text-label-md px-gutter-lg py-gutter-sm rounded-full hover:bg-primary transition-colors duration-state-change"
                >
                  <span>Contact School</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Office Hours Section */}
      <section className="bg-surface text-on-surface py-section-sm md:py-section-lg">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-center">
          <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
            <div className="inline-flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                schedule
              </span>
              <span className="font-label text-label-md text-on-surface-variant">
                Office Hours • Placeholders
              </span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              We&apos;re available to assist you.
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Please confirm office availability via phone or WhatsApp before planning your campus
              visit.
            </p>
          </div>

          <div className="lg:col-span-7 bg-surface-warm rounded-lg p-gutter-lg md:p-gutter-xl border border-outline-variant/40 flex flex-col gap-gutter-md">
            {[
              { day: 'Monday to Friday', time: '8:30 AM – 2:30 PM (Placeholder)', border: true },
              { day: 'Saturday', time: '9:00 AM – 1:00 PM (Placeholder)', border: true },
              { day: 'Sunday', time: 'Closed (Placeholder)', border: true },
              {
                day: 'Admission Office Timings',
                time: '9:00 AM – 2:00 PM (Placeholder)',
                border: true,
              },
              {
                day: 'Holiday Availability',
                time: 'Closed on Public Holidays (Placeholder)',
                border: false,
              },
            ].map((row) => (
              <div
                key={row.day}
                className={`flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-xs ${
                  row.border ? 'border-b border-outline-variant/40 pb-gutter-sm' : ''
                }`}
              >
                <span className="font-headline text-title-md text-on-surface">{row.day}</span>
                <span className="font-body text-body-md text-on-surface-variant tabular-nums">
                  {row.time}
                </span>
              </div>
            ))}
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
              <span className="font-label text-label-md text-on-surface-variant">Quick Answers</span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              How can we help?
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Browse quick answers to common parent enquiries, or message our team directly on
              WhatsApp.
            </p>
            <a
              href={`https://wa.me/${SCHOOL_INFO.whatsappNumber}?text=Hello%20Raj%20Public%20School%2C%20I%20have%20a%20question.`}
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
            {CONTACT_FAQS.map((faq, idx) => {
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

      {/* Final Contact CTA */}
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
              <span className="font-label text-label-md text-on-primary">
                Your Journey Starts Here
              </span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-primary text-balance">
              Great futures begin with a conversation.
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-on-primary-container max-w-xl text-pretty">
              Connect with Raj Public School and take the first step towards your child&apos;s
              educational journey.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-gutter-sm md:gap-gutter-md w-full sm:w-auto">
              <a
                href={SCHOOL_INFO.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-between sm:justify-start gap-gutter-sm bg-accent text-on-accent font-label text-label-lg pl-gutter-lg pr-gutter-sm py-gutter-sm rounded-full hover:bg-accent-soft transition-colors duration-state-change"
              >
                <span>Enquire on WhatsApp</span>
                <span
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-on-primary"
                  aria-hidden="true"
                >
                  <span className="material-symbols-outlined text-body-md">chat</span>
                </span>
              </a>

              <button
                type="button"
                onClick={() => onNavigate('admission')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm bg-primary-container text-on-primary border border-on-primary/25 font-label text-label-lg px-gutter-lg py-gutter-md rounded-full hover:bg-primary transition-colors duration-state-change"
              >
                <span>Apply for Admission</span>
              </button>
            </div>
          </div>

          <div className="md:col-span-5 order-1 md:order-2">
            <div className="rounded-lg overflow-hidden border border-on-primary/15">
              <SafeImage
                src={IMAGES.heroCampusStudents}
                alt="Smiling Indian school students and teachers at Raj Public School"
                className="w-full h-56 md:h-80 object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
