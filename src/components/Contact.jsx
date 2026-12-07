import { useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { CODING_PROFILES, PERSONAL_INFO } from '../data/portfolioData';
import { Reveal } from './MotionPrimitives';
import SectionHeading from './SectionHeading';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [copied, setCopied] = useState(false);

  const githubUrl = CODING_PROFILES.find((p) => p.id === 'github')?.url;
  const linkedinUrl = CODING_PROFILES.find((p) => p.id === 'linkedin')?.url;

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a brief subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status) setStatus(null);
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(form.subject.trim() || 'Portfolio Inquiry');
    const body = encodeURIComponent(
      `Hi Indhusree,\n\n${form.message.trim()}\n\nBest regards,\n${form.name.trim()}\n(${form.email.trim()})`
    );
    return `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        text: 'Please review the highlighted fields before continuing.',
      });
      return;
    }

    window.location.href = buildMailtoHref();
    setStatus({
      type: 'success',
      text: `Opening your email client to send this message to ${PERSONAL_INFO.email}. If no mail app opens, use Copy Message below.`,
    });
  };

  const handleCopyMessage = async () => {
    const formatted = `To: ${PERSONAL_INFO.email}\nFrom: ${form.name.trim() || 'Visitor'} <${
      form.email.trim() || 'not-provided'
    }>\nSubject: ${form.subject.trim() || 'Portfolio Inquiry'}\n\n${form.message.trim()}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setStatus({
        type: 'error',
        text: `Unable to access clipboard. You can email ${PERSONAL_INFO.email} directly.`,
      });
    }
  };

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-24 bg-oceanic-section border-t border-[#274D60]/45 text-[#ECF7F8] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/3 w-96 h-96 rounded-full bg-[#0A7075]/18 blur-[130px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Build Something"
          highlight="Amazing Together."
          subtitle="I'm always interested in exploring innovative ideas, collaborating on exciting projects, and connecting with people who share a passion for technology."
        />

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Contact Information Column */}
          <Reveal className="lg:col-span-5 space-y-4">
            <div className="rounded-3xl glass-navy animated-border-card text-[#ECF7F8] p-7 sm:p-8">
              <h3 className="font-display text-xl font-bold">Direct Contact Details</h3>
              <p className="mt-2 text-sm text-[#9EC3D2] leading-relaxed">
                Compose a message below or reach out directly via email, LinkedIn, or GitHub.
              </p>

              <div className="mt-6 space-y-4">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#032F30]/85 border border-[#274D60] hover:border-[#0C969C] transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#274D60]/75 text-[#0C969C] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-wider text-[#9EC3D2] font-semibold">
                      Email
                    </p>
                    <p className="text-sm font-medium text-[#ECF7F8] group-hover:text-[#6BA3BE] truncate transition-colors">
                      {PERSONAL_INFO.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#032F30]/85 border border-[#274D60]">
                  <div className="w-10 h-10 rounded-xl bg-[#274D60]/75 text-[#6BA3BE] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#9EC3D2] font-semibold">
                      Location
                    </p>
                    <p className="text-sm font-medium text-[#ECF7F8]">{PERSONAL_INFO.location}</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-[#274D60]/60 flex flex-wrap gap-3">
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#032F30] hover:bg-[#274D60]/80 border border-[#0A7075] text-[#ECF7F8] transition-colors"
                >
                  <FaLinkedinIn className="w-3.5 h-3.5 text-[#0C969C]" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#032F30] hover:bg-[#274D60]/80 border border-[#0A7075] text-[#ECF7F8] transition-colors"
                >
                  <FaGithub className="w-3.5 h-3.5 text-[#0C969C]" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Accessible Contact Form Column */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-navy rounded-3xl p-7 sm:p-9 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#D8EFF4]/90 mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    className={`w-full px-4 py-3 rounded-xl bg-[#031716]/90 border text-sm text-[#ECF7F8] placeholder:text-[#9EC3D2]/50 focus:outline-none focus:ring-2 focus:ring-[#0C969C]/40 ${
                      errors.name ? 'border-red-400' : 'border-[#0A7075] focus:border-[#0C969C]'
                    }`}
                  />
                  {errors.name && (
                    <p id="error-name" className="mt-1.5 text-xs text-red-300">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#D8EFF4]/90 mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className={`w-full px-4 py-3 rounded-xl bg-[#031716]/90 border text-sm text-[#ECF7F8] placeholder:text-[#9EC3D2]/50 focus:outline-none focus:ring-2 focus:ring-[#0C969C]/40 ${
                      errors.email ? 'border-red-400' : 'border-[#0A7075] focus:border-[#0C969C]'
                    }`}
                  />
                  {errors.email && (
                    <p id="error-email" className="mt-1.5 text-xs text-red-300">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#D8EFF4]/90 mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Project collaboration, opportunity, or hello"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                  className={`w-full px-4 py-3 rounded-xl bg-[#031716]/90 border text-sm text-[#ECF7F8] placeholder:text-[#9EC3D2]/50 focus:outline-none focus:ring-2 focus:ring-[#0C969C]/40 ${
                    errors.subject ? 'border-red-400' : 'border-[#0A7075] focus:border-[#0C969C]'
                  }`}
                />
                {errors.subject && (
                  <p id="error-subject" className="mt-1.5 text-xs text-red-300">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#D8EFF4]/90 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Share a bit about what you'd like to discuss..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  className={`w-full px-4 py-3 rounded-xl bg-[#031716]/90 border text-sm text-[#ECF7F8] placeholder:text-[#9EC3D2]/50 focus:outline-none focus:ring-2 focus:ring-[#0C969C]/40 resize-y ${
                    errors.message ? 'border-red-400' : 'border-[#0A7075] focus:border-[#0C969C]'
                  }`}
                />
                {errors.message && (
                  <p id="error-message" className="mt-1.5 text-xs text-red-300">
                    {errors.message}
                  </p>
                )}
              </div>

              {status && (
                <div
                  role="status"
                  className={`flex items-start gap-2.5 rounded-xl p-3.5 text-xs sm:text-sm ${
                    status.type === 'success'
                      ? 'bg-[#032F30] text-[#D8EFF4] border border-[#0C969C]/60'
                      : 'bg-red-950/60 text-red-200 border border-red-500/40'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#0C969C]" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-400" />
                  )}
                  <span>{status.text}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-[#031716] bg-gradient-to-r from-[#0C969C] to-[#6BA3BE] hover:from-[#6BA3BE] hover:to-[#0C969C] shadow-md transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Compose in Email App</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold text-[#ECF7F8] bg-[#032F30] hover:bg-[#274D60]/80 border border-[#0A7075] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#0C969C]" />
                      <span>Copied to Clipboard</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#0C969C]" />
                      <span>Copy Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
