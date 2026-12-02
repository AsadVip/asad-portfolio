import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Copy,
  Download,
  Loader2,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { SocialLinks } from '../components/SocialLinks';
import { siteData } from '../data/site';

interface ContactProps {
  subject: string;
  onSubjectChange: (value: string) => void;
}

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

type SubmissionState =
  | 'idle'
  | 'submitting'
  | 'backend-success'
  | 'backend-error'
  | 'whatsapp-opened'
  | 'email-opened';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact({ subject, onSubjectChange }: ContactProps) {
  const contactEndpoint =
    (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined)?.trim() || '';
  const hasBackendEndpoint = contactEndpoint.length > 0;

  const [values, setValues] = useState<Omit<FormValues, 'subject'>>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmissionState>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const fullValues: FormValues = {
    ...values,
    subject,
  };

  const validate = (current: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (current.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(current.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (current.subject.trim().length < 3) {
      nextErrors.subject = 'Please include a short subject or service topic.';
    }
    if (current.message.trim().length < 10) {
      nextErrors.message = 'Please add a short project summary (at least 10 characters).';
    }
    return nextErrors;
  };

  const focusFirstInvalidField = (validationErrors: FormErrors) => {
    const order: (keyof FormValues)[] = ['name', 'email', 'subject', 'message'];
    const firstKey = order.find((key) => Boolean(validationErrors[key]));
    if (firstKey) {
      document.getElementById(`contact-${firstKey}`)?.focus();
    }
  };

  const buildFormattedMessage = () => {
    return [
      `Hello Asad (${siteData.brand}),`,
      '',
      `Name: ${fullValues.name.trim()}`,
      `Email: ${fullValues.email.trim()}`,
      `Topic: ${fullValues.subject.trim()}`,
      '',
      'Project Details:',
      fullValues.message.trim(),
    ].join('\n');
  };

  const handleWhatsAppDispatch = () => {
    const validationErrors = validate(fullValues);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setStatus('idle');
      focusFirstInvalidField(validationErrors);
      return;
    }

    const text = encodeURIComponent(buildFormattedMessage());
    window.open(`${siteData.whatsappHref}?text=${text}`, '_blank', 'noopener,noreferrer');
    setStatus('whatsapp-opened');
  };

  const handleEmailDispatch = () => {
    const validationErrors = validate(fullValues);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setStatus('idle');
      focusFirstInvalidField(validationErrors);
      return;
    }

    const encodedSubject = encodeURIComponent(fullValues.subject.trim());
    const body = encodeURIComponent(buildFormattedMessage());
    window.location.href = `mailto:${siteData.email}?subject=${encodedSubject}&body=${body}`;
    setStatus('email-opened');
  };

  const handleFormSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!hasBackendEndpoint) {
      handleWhatsAppDispatch();
      return;
    }

    const validationErrors = validate(fullValues);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      focusFirstInvalidField(validationErrors);
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch(contactEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: fullValues.name.trim(),
          email: fullValues.email.trim(),
          subject: fullValues.subject.trim(),
          message: fullValues.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Submission returned status ${response.status}.`);
      }

      setStatus('backend-success');
      setValues({ name: '', email: '', message: '' });
      onSubjectChange('');
    } catch (err) {
      setStatus('backend-error');
      setErrorMessage(
        err instanceof Error
          ? `${err.message} You can send your message directly via WhatsApp or Email below.`
          : 'Could not reach the form endpoint. Please use WhatsApp or Email directly.'
      );
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteData.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = siteData.emailHref;
    }
  };

  const updateField = (field: keyof FormValues, value: string) => {
    if (field === 'subject') {
      onSubjectChange(value);
    } else {
      setValues((prev) => ({ ...prev, [field]: value }));
    }
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status !== 'idle' && status !== 'submitting') {
      setStatus('idle');
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-10 overflow-x-clip rounded-t-[2rem] bg-[#F4F4F1] pt-14 pb-20 text-[#111111] sm:rounded-t-[3.75rem] sm:pt-28 sm:pb-36"
    >
      {/* Sculptural 3D Corner Accents Matching 00:17–00:18 of Video */}
      <img
        src="/images/decorative/bolt-gold.svg"
        alt=""
        aria-hidden="true"
        width={120}
        height={120}
        loading="lazy"
        className="animate-float-slow pointer-events-none absolute top-4 right-3 h-14 w-14 opacity-90 select-none sm:-top-4 sm:right-4 sm:h-24 sm:w-24 lg:right-12 lg:h-28 lg:w-28"
      />
      <img
        src="/images/decorative/torus-violet.svg"
        alt=""
        aria-hidden="true"
        width={120}
        height={120}
        loading="lazy"
        className="animate-float-reverse pointer-events-none absolute bottom-12 -left-4 hidden h-24 w-24 select-none md:block lg:left-6 lg:h-28 lg:w-28"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-9 lg:grid-cols-12 lg:gap-14">
          {/* Left Column — Monumental Stacked LET'S GET IN TOUCH + Direct Verified Channels */}
          <div className="lg:col-span-5">
            <h2
              id="contact-heading"
              className="font-display text-[clamp(2.75rem,7.2vw,5.25rem)] leading-[0.94] font-black tracking-[-0.04em] text-[#111111] uppercase"
            >
              <span className="block">LET&apos;S</span>
              <span className="block">GET IN</span>
              <span className="block">TOUCH</span>
            </h2>

            {/* Direct Underlined Email + Copy Button (Matches 00:18) */}
            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <a
                href={siteData.emailHref}
                className="break-all font-sans text-base font-semibold text-[#111111] underline decoration-[#111111]/45 underline-offset-4 transition-colors hover:text-[#6D28D9] sm:text-lg"
              >
                {siteData.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex min-h-9 items-center gap-1 rounded-full border border-[#111111]/20 bg-white px-3 py-1 text-xs font-semibold text-[#111111] transition-colors hover:border-[#6D28D9]"
              >
                <Copy className="h-3 w-3" aria-hidden="true" />
                <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            {/* Direct Verified WhatsApp & Agency Links */}
            <div className="mt-6 space-y-2.5 border-t border-[#111111]/12 pt-5 text-sm text-[#3A3A36]">
              <p className="flex flex-wrap items-center gap-2">
                <span className="font-bold text-[#111111]">WhatsApp:</span>
                <a
                  href={siteData.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#6D28D9] underline underline-offset-4 hover:text-[#111111]"
                >
                  <span>{siteData.whatsappLocal}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <span className="text-xs text-[#666660]">({siteData.whatsappInternational})</span>
              </p>

              <p className="flex flex-wrap items-center gap-2">
                <span className="font-bold text-[#111111]">Agency:</span>
                <a
                  href={siteData.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#111111] underline decoration-[#111111]/35 underline-offset-4 hover:text-[#6D28D9]"
                >
                  <span>{siteData.websiteLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </p>

              <p>
                <span className="font-bold text-[#111111]">Location:</span> {siteData.location}
              </p>

              <p className="flex flex-wrap items-center gap-2">
                <span className="font-bold text-[#111111]">Resume:</span>
                <a
                  href={siteData.resume.pdfUrl}
                  download={siteData.resume.downloadFileName}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#6D28D9] underline underline-offset-4 hover:text-[#111111]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download Resume (PDF)</span>
                </a>
              </p>

              <div className="border-t border-[#111111]/12 pt-4">
                <p className="text-xs font-bold tracking-[0.14em] text-[#444440] uppercase">
                  Follow &amp; Connect
                </p>
                <SocialLinks variant="light" showLabels className="mt-3" />
              </div>
            </div>
          </div>

          {/* Right Column — Clean Minimalist Bottom-Border Editorial Form Matching 00:17–00:18 */}
          <div className="lg:col-span-7">
            <form onSubmit={handleFormSubmit} noValidate className="space-y-6">
              {/* Full Name */}
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-bold tracking-[0.14em] text-[#444440] uppercase"
                >
                  Full Name <span className="text-[#DB2777]">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={values.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  placeholder="Your name"
                  className={`mt-1.5 w-full border-0 border-b bg-transparent px-0 py-3 text-base font-medium text-[#111111] placeholder:text-[#8A8A84] focus:outline-none ${
                    errors.name
                      ? 'border-rose-600 focus:border-rose-600'
                      : 'border-[#111111]/25 focus:border-[#6D28D9]'
                  }`}
                />
                {errors.name && (
                  <p id="contact-name-error" role="alert" className="mt-1.5 text-xs font-medium text-rose-700">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Email + Service/Subject Side-by-Side Matching 00:17 */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-bold tracking-[0.14em] text-[#444440] uppercase"
                  >
                    Email <span className="text-[#DB2777]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={values.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@example.com"
                    className={`mt-1.5 w-full border-0 border-b bg-transparent px-0 py-3 text-base font-medium text-[#111111] placeholder:text-[#8A8A84] focus:outline-none ${
                      errors.email
                        ? 'border-rose-600 focus:border-rose-600'
                        : 'border-[#111111]/25 focus:border-[#6D28D9]'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-rose-700"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-bold tracking-[0.14em] text-[#444440] uppercase"
                  >
                    Service / Subject <span className="text-[#DB2777]">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => updateField('subject', e.target.value)}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    placeholder="Website, Clinic Site, or Meta Ads"
                    className={`mt-1.5 w-full border-0 border-b bg-transparent px-0 py-3 text-base font-medium text-[#111111] placeholder:text-[#8A8A84] focus:outline-none ${
                      errors.subject
                        ? 'border-rose-600 focus:border-rose-600'
                        : 'border-[#111111]/25 focus:border-[#6D28D9]'
                    }`}
                  />
                  {errors.subject && (
                    <p
                      id="contact-subject-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-rose-700"
                    >
                      {errors.subject}
                    </p>
                  )}
                </div>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-bold tracking-[0.14em] text-[#444440] uppercase"
                >
                  Message <span className="text-[#DB2777]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={3}
                  required
                  value={values.message}
                  onChange={(e) => updateField('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Tell me about your website, clinic, or campaign goals..."
                  className={`mt-1.5 w-full resize-y border-0 border-b bg-transparent px-0 py-3 text-base font-medium text-[#111111] placeholder:text-[#8A8A84] focus:outline-none ${
                    errors.message
                      ? 'border-rose-600 focus:border-rose-600'
                      : 'border-[#111111]/25 focus:border-[#6D28D9]'
                  }`}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-rose-700"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Honest Feedback Banners */}
              {status === 'backend-success' && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-2xl border border-emerald-600/35 bg-emerald-600/10 p-4 text-sm font-medium text-emerald-950"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                  <p>Thank you — your project inquiry has been submitted. Asad will reply shortly.</p>
                </div>
              )}

              {status === 'backend-error' && (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-2xl border border-rose-600/35 bg-rose-600/10 p-4 text-sm font-medium text-rose-950"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-700" aria-hidden="true" />
                  <p>{errorMessage}</p>
                </div>
              )}

              {status === 'whatsapp-opened' && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-2xl border border-[#6D28D9]/35 bg-[#6D28D9]/10 p-4 text-sm font-medium text-[#1F1235]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6D28D9]" aria-hidden="true" />
                  <p>
                    WhatsApp opened in a new tab with your formatted brief. Press <strong>Send</strong>{' '}
                    in WhatsApp to finish.
                  </p>
                </div>
              )}

              {status === 'email-opened' && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-2xl border border-[#6D28D9]/35 bg-[#6D28D9]/10 p-4 text-sm font-medium text-[#1F1235]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6D28D9]" aria-hidden="true" />
                  <p>
                    Your email client opened with your draft addressed to{' '}
                    <strong>{siteData.email}</strong>. Send the email there to complete delivery.
                  </p>
                </div>
              )}

              {/* Pill Action Controls Matching Wide Pill Aesthetic of 00:17–00:18 */}
              <div className="pt-2">
                {hasBackendEndpoint ? (
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-[#111111] bg-[#111111] px-8 py-3.5 font-display text-xs font-extrabold tracking-[0.18em] text-white uppercase transition-colors hover:bg-[#6D28D9] hover:border-[#6D28D9] disabled:opacity-60"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <span>Send</span>
                    )}
                  </button>
                ) : (
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <button
                      type="submit"
                      className="pill-cta-vivid inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3.5 font-display text-xs font-extrabold tracking-[0.15em] text-white uppercase transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleEmailDispatch}
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#111111]/40 bg-transparent px-6 py-3.5 font-display text-xs font-extrabold tracking-[0.15em] text-[#111111] uppercase transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-white"
                    >
                      <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Send via Email App</span>
                    </button>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
