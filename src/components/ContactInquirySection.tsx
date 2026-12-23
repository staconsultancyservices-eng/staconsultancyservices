import React, { useState } from 'react';
import {
  Phone,
  Mail,
  Send,
  CheckCircle2,
} from 'lucide-react';
import { STA_SERVICES } from '../data/accountingData';

interface ContactInquirySectionProps {
  preselectedService?: string;
  id?: string;
}

export const ContactInquirySection: React.FC<ContactInquirySectionProps> = ({
  preselectedService,
  id = 'contact',
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(preselectedService || 'GST Registration & Return Filing');
  const [contactMode, setContactMode] = useState<'Call' | 'WhatsApp' | 'Email'>('WhatsApp');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Sync if preselectedService changes
  React.useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  const [submitError, setSubmitError] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const body = new URLSearchParams();
    new FormData(event.currentTarget).forEach((value, key) => {
      if (typeof value === 'string') body.append(key, value);
    });

    setIsSubmitting(true);
    setSubmitError(false);
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
      });
      if (!response.ok) throw new Error('Inquiry submission failed');
      setIsSubmitted(true);
    } catch {
      setSubmitError(true);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id={id} className="scroll-mt-16 space-y-8">
      {/* Section Header */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-cyan-500/10 text-cyan-400 text-xs font-mono font-semibold uppercase border border-cyan-500/20">
          <Phone className="w-3.5 h-3.5" />
          <span>Direct Advisory Desk • FY 2026–27</span>
        </div>
        <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight mt-2">
          Contact STA Team
        </h2>
        <p className="text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
          We provide dedicated taxation and accounting consultancy. For any service, reach out directly or submit your details below to schedule a discussion.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Form Container (7 cols) */}
        <div className="lg:col-span-7 bg-[#111724] border border-slate-800 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden">
          <div className="absolute -top-16 -right-16 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

          {isSubmitted ? (
            <div className="py-10 text-center space-y-4 animate-in fade-in">
              <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white">Inquiry Received</h3>
              <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
                Thank you, <span className="text-white font-semibold">{name}</span>! STA Team has received your inquiry regarding{' '}
                <span className="text-cyan-400 font-semibold">{service}</span>. We will connect with you via{' '}
                <span className="text-white font-semibold">{contactMode}</span> at{' '}
                <span className="text-cyan-400 font-mono font-semibold">{contactMode === 'Email' ? email : phone}</span> shortly.
              </p>
              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setIsSubmitted(false);
                    setMessage('');
                  }}
                  className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form
              name="contact"
              method="POST"
              onSubmit={handleSubmit}
              className="space-y-5 relative z-10"
            >
              <input type="hidden" name="form-name" value="contact" />
              <input type="text" name="bot-field" hidden />
              <fieldset disabled={isSubmitting} className="space-y-5">

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Your Name <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter full name"
                      className="w-full px-3.5 py-2.5 bg-[#0C111A] border border-slate-700/80 rounded-xl text-white text-xs placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Contact Phone Number <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 9876543210"
                      className="w-full px-3.5 py-2.5 bg-[#0C111A] border border-slate-700/80 rounded-xl text-white text-xs font-mono placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Email Address <span className="text-slate-500 text-[10px]">{contactMode === 'Email' ? '(Required)' : '(Optional)'}</span>
                    </label>
                    <input
                      required={contactMode === 'Email'}
                      type="email"
                      name="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@business.com"
                      className="w-full px-3.5 py-2.5 bg-[#0C111A] border border-slate-700/80 rounded-xl text-white text-xs placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Service Required
                    </label>
                    <select
                      name="service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#0C111A] border border-slate-700/80 rounded-xl text-white text-xs focus:outline-none focus:border-cyan-400 transition-colors"
                    >
                      {STA_SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="General Tax Consultation">General Tax Consultation</option>
                      <option value="Other Advisory">Other Accounting / Compliance</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Preferred Mode of Contact
                  </label>
                  <input type="hidden" name="contactMode" value={contactMode} />
                  <div className="grid grid-cols-3 gap-2">
                    {(['WhatsApp', 'Call', 'Email'] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        aria-pressed={contactMode === mode}
                        onClick={() => setContactMode(mode)}
                        className={`py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer border ${
                          contactMode === mode
                            ? 'bg-cyan-500/15 border-cyan-400 text-cyan-300'
                            : 'bg-[#0C111A] border-slate-700/60 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="block text-xs font-semibold text-slate-300">
                  Message <span className="text-slate-500">(Optional)</span>
                  <textarea
                    name="message"
                    rows={4}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#0C111A] px-3.5 py-2.5 text-white"
                  />
                </label>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 disabled:opacity-70"
                >
                  <Send className="h-4 w-4" />
                  {isSubmitting ? 'Sending…' : 'Send Inquiry'}
                </button>
              </fieldset>
              {submitError && (
                <p role="alert" className="text-sm text-rose-400">
                  Your inquiry could not be sent. Please try again.
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
