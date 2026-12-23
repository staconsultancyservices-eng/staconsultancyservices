import React from 'react';

export function ContactInquirySection({
  id = 'contact',
  preselectedService,
}: {
  id?: string;
  preselectedService?: string;
}) {
  const serviceText = preselectedService ? ` about ${preselectedService}` : '';
  const whatsappMessage = encodeURIComponent(
    `Hello STA Consultancy, I would like to inquire${serviceText}.`
  );
  const emailSubject = encodeURIComponent(
    `Consultation Inquiry${serviceText} - STA Consultancy`
  );
  const emailBody = encodeURIComponent(
    `Hello STA Consultancy team,\n\nI would like to inquire${serviceText}.\n\nName:\nPhone:\nDetails:`
  );

  return (
    <section
      id={id}
      className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-6 py-20 text-center text-white"
    >
      <div className="w-full rounded-2xl border border-slate-800 bg-slate-900/70 p-8 shadow-xl">
        <h2 className="text-3xl font-bold tracking-tight text-white">
          Contact STA Team
        </h2>
        <p className="mt-3 text-sm text-slate-300">
          Reach out directly on WhatsApp or by email for taxation, accounting,
          and advisory services.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <a
            href={`https://wa.me{whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            Contact on WhatsApp
          </a>

          <a
            href={`mailto:staconsultancyservices@https://gmail.com{emailSubject}&body=${emailBody}`}
            className="inline-flex items-center justify-center rounded-xl border border-cyan-400/50 bg-cyan-500/10 px-6 py-3.5 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-500/20"
          >
            Contact via Email
          </a>
        </div>
      </div>
    </section>
  );
}
