import { useState, useEffect } from 'react';
import { Send, Copy, Check, Mail, ExternalLink, AlertCircle } from 'lucide-react';
import {
  PORTFOLIO_CONFIG,
  PROFILE_LINKS,
  SERVICES,
} from '../data/portfolioConfig';

interface ContactSectionProps {
  preselectedService: string;
}

type FormMode = 'project' | 'general';

interface FormErrors {
  name?: string;
  email?: string;
  service?: string;
  description?: string;
}

export default function ContactSection({ preselectedService }: ContactSectionProps) {
  const [mode, setMode] = useState<FormMode>('project');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [service, setService] = useState(preselectedService || SERVICES[0].title);
  const [timeline, setTimeline] = useState('Flexible / Exploratory');
  const [description, setDescription] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [deliveryState, setDeliveryState] = useState<
    'idle' | 'sent' | 'endpoint-missing' | 'network-error'
  >('idle');
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
      setMode('project');
      setDeliveryState('idle');
    }
  }, [preselectedService]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please provide a valid email address.';
    }
    if (!service.trim()) {
      next.service = 'Please select a service or enquiry area.';
    }
    if (description.trim().length < 15) {
      next.description = 'Please include a brief project or enquiry summary (at least 15 characters).';
    }
    return next;
  };

  const buildFormattedSummary = () => {
    const lines = [
      `Enquiry Type: ${mode === 'project' ? 'Project Enquiry' : 'General Professional Contact'}`,
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Organisation: ${organisation.trim() || 'Not specified'}`,
      `Service Required: ${service}`,
      ...(mode === 'project' ? [`Target Timeline: ${timeline}`] : []),
      '',
      'Project / Enquiry Description:',
      description.trim(),
    ];
    return lines.join('\n');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorBanner(null);
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const endpoint = PORTFOLIO_CONFIG.contactEndpoint;

    // Strictly refuse to fake a "Message Sent" success when no real backend/email endpoint is configured.
    if (!endpoint) {
      setDeliveryState('endpoint-missing');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          mode,
          name: name.trim(),
          email: email.trim(),
          organisation: organisation.trim(),
          service,
          timeline: mode === 'project' ? timeline : undefined,
          description: description.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Submission endpoint returned status ${response.status}.`);
      }

      setDeliveryState('sent');
      setName('');
      setEmail('');
      setOrganisation('');
      setDescription('');
    } catch (err) {
      setDeliveryState('network-error');
      setErrorBanner(
        err instanceof Error
          ? err.message
          : 'Could not reach the configured submission endpoint. You can copy your formatted enquiry below.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildFormattedSummary());
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      setCopiedSummary(false);
    }
  };

  const mailtoHref = PORTFOLIO_CONFIG.contactEmail
    ? `mailto:${PORTFOLIO_CONFIG.contactEmail}?subject=${encodeURIComponent(
        `Portfolio Enquiry: ${service}`
      )}&body=${encodeURIComponent(buildFormattedSummary())}`
    : null;

  return (
    <section id="contact" className="bg-[#0B162C] text-[#FAFAF8] py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Positioning & Direct Professional Channels */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-[#DFC48D] tracking-wide">
              Contact &amp; Professional Engagement
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAFAF8] mt-2 leading-tight">
              Let&apos;s turn complex business ideas into intelligent solutions.
            </h2>
            <p className="text-[15px] text-[#D6DCE6] leading-relaxed mt-4">
              Available for international consulting, business and HR analytics projects, Power BI reporting, AI solutions and chatbot development, regulatory compliance advisory, and corporate AI video production.
            </p>

            {/* Professional Channel Slots */}
            <div className="mt-8 space-y-4">
              {PROFILE_LINKS.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#112240] border border-[#1E3A66] rounded-xl p-4 flex items-start justify-between gap-4"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#DFC48D]">
                      {item.label}
                    </p>
                    <p className="text-sm font-medium text-[#FAFAF8] mt-1 break-words">
                      {item.url ? item.handleDisplay : item.placeholderLabel}
                    </p>
                    <p className="text-xs text-[#94A3B8] mt-0.5">
                      {item.url ? item.note : item.handleDisplay}
                    </p>
                  </div>
                  {item.url && (
                    <a
                      href={item.url}
                      target={item.id === 'email' ? undefined : '_blank'}
                      rel={item.id === 'email' ? undefined : 'noopener noreferrer'}
                      aria-label={`Open ${item.label}`}
                      className="w-9 h-9 rounded-md bg-[#1D3560] hover:bg-[#DFC48D] hover:text-[#0B162C] text-[#DFC48D] flex items-center justify-center transition-colors shrink-0"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Validated Contact & Project Enquiry Form */}
          <div className="lg:col-span-7 bg-[#FAFAF8] text-[#181E29] rounded-2xl p-6 sm:p-8 border border-[#E4DFD4]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E4DFD4] pb-5">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#0B162C]">
                  {mode === 'project' ? 'Project Enquiry Form' : 'General Contact Form'}
                </h3>
                <p className="text-xs text-[#5A6475] mt-1">
                  All fields marked with * are validated prior to dispatch.
                </p>
              </div>

              {/* Dual-Mode Toggle */}
              <div
                role="group"
                aria-label="Enquiry form type"
                className="inline-flex items-center p-1 bg-[#F4F2EC] rounded-lg self-start"
              >
                <button
                  type="button"
                  onClick={() => {
                    setMode('project');
                    setDeliveryState('idle');
                  }}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                    mode === 'project'
                      ? 'bg-[#0B162C] text-[#FAFAF8]'
                      : 'text-[#4A5568] hover:text-[#0B162C]'
                  }`}
                >
                  Project Enquiry
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('general');
                    setDeliveryState('idle');
                  }}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                    mode === 'general'
                      ? 'bg-[#0B162C] text-[#FAFAF8]'
                      : 'text-[#4A5568] hover:text-[#0B162C]'
                  }`}
                >
                  General Contact
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-[#0B162C] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Your full name"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8D2C5] rounded-md text-[#181E29] focus:border-[#0B162C] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="text-xs text-[#9B2C2C] mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-[#0B162C] mb-1.5">
                    Professional Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="name@organisation.com"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8D2C5] rounded-md text-[#181E29] focus:border-[#0B162C] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="text-xs text-[#9B2C2C] mt-1">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-org" className="block text-xs font-semibold text-[#0B162C] mb-1.5">
                    Organisation / Company
                  </label>
                  <input
                    id="contact-org"
                    type="text"
                    value={organisation}
                    onChange={(e) => setOrganisation(e.target.value)}
                    placeholder="Organisation name (optional)"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8D2C5] rounded-md text-[#181E29] focus:border-[#0B162C] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-service" className="block text-xs font-semibold text-[#0B162C] mb-1.5">
                    Service Required *
                  </label>
                  <select
                    id="contact-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8D2C5] rounded-md text-[#181E29] focus:border-[#0B162C] focus:outline-none"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.number}. {s.title}
                      </option>
                    ))}
                    <option value="Executive CV / Credential Request">
                      Executive CV / Credential Request
                    </option>
                    <option value="Speaking, Recruitment & General Enquiry">
                      Speaking, Recruitment &amp; General Enquiry
                    </option>
                  </select>
                  {errors.service && (
                    <p className="text-xs text-[#9B2C2C] mt-1">{errors.service}</p>
                  )}
                </div>
              </div>

              {mode === 'project' && (
                <div>
                  <label htmlFor="contact-timeline" className="block text-xs font-semibold text-[#0B162C] mb-1.5">
                    Indicative Timeline
                  </label>
                  <select
                    id="contact-timeline"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8D2C5] rounded-md text-[#181E29] focus:border-[#0B162C] focus:outline-none"
                  >
                    <option value="Immediate (Within 2 Weeks)">Immediate (Within 2 Weeks)</option>
                    <option value="Near-Term (1–2 Months)">Near-Term (1–2 Months)</option>
                    <option value="Quarterly / Strategic Initiative">Quarterly / Strategic Initiative</option>
                    <option value="Flexible / Exploratory">Flexible / Exploratory</option>
                  </select>
                </div>
              )}

              <div>
                <label htmlFor="contact-desc" className="block text-xs font-semibold text-[#0B162C] mb-1.5">
                  Project Description / Message *
                </label>
                <textarea
                  id="contact-desc"
                  rows={4}
                  required
                  value={description}
                  onChange={(e) => {
                    setDescription(e.target.value);
                    if (errors.description) {
                      setErrors((prev) => ({ ...prev, description: undefined }));
                    }
                  }}
                  placeholder="Share your business objectives, analytics needs, AI solution requirements, or video brief..."
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8D2C5] rounded-md text-[#181E29] focus:border-[#0B162C] focus:outline-none"
                />
                {errors.description && (
                  <p className="text-xs text-[#9B2C2C] mt-1">{errors.description}</p>
                )}
              </div>

              {/* Honest Submission Feedback States */}
              {deliveryState === 'sent' && (
                <div
                  role="status"
                  className="p-4 bg-[#EEF7F3] border border-[#B5DFCD] rounded-lg text-xs text-[#1E6B52]"
                >
                  <strong className="font-semibold">Enquiry Delivered:</strong> Your message was submitted through the configured form endpoint. Thank you for reaching out.
                </div>
              )}

              {deliveryState === 'network-error' && (
                <div
                  role="alert"
                  className="p-4 bg-[#FDF2F2] border border-[#F5C2C2] rounded-lg text-xs text-[#9B2C2C] space-y-2"
                >
                  <p className="font-semibold flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>Submission Could Not Be Completed</span>
                  </p>
                  <p>{errorBanner}</p>
                </div>
              )}

              {deliveryState === 'endpoint-missing' && (
                <div
                  role="status"
                  className="p-4 bg-[#FAF6EC] border border-[#DEC99A] rounded-lg text-xs text-[#333C4B] space-y-3"
                >
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-[#8B6C32] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#0B162C]">
                        Form Validated — Direct Email Delivery Not Yet Connected
                      </p>
                      <p className="mt-1 leading-relaxed">
                        No automated server submission has occurred because an external form API (<code className="font-data text-[#0B162C]">VITE_CONTACT_ENDPOINT</code>) is not configured. Your enquiry is validated and ready to send directly to <strong className="font-semibold text-[#0B162C]">{PORTFOLIO_CONFIG.contactEmail}</strong> via your email client or copy to clipboard below.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#FAFAF8] bg-[#0B162C] hover:bg-[#132445] rounded-md transition-colors"
                    >
                      {copiedSummary ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedSummary ? 'Enquiry Copied to Clipboard' : 'Copy Formatted Enquiry'}</span>
                    </button>
                    {mailtoHref && (
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0B162C] bg-white border border-[#D8D2C5] hover:bg-[#F4F2EC] rounded-md transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Open in Email Client</span>
                      </a>
                    )}
                  </div>
                </div>
              )}

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-[11px] text-[#5A6475]">
                  {PORTFOLIO_CONFIG.contactEndpoint
                    ? 'Connected to live submission endpoint.'
                    : 'Configure VITE_CONTACT_ENDPOINT in environment variables to enable automated email submission.'}
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-semibold text-[#FAFAF8] bg-[#0B162C] hover:bg-[#132445] disabled:opacity-60 rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  <span>
                    {submitting
                      ? 'Submitting...'
                      : PORTFOLIO_CONFIG.contactEndpoint
                      ? 'Submit Enquiry'
                      : 'Validate & Prepare Enquiry'}
                  </span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
