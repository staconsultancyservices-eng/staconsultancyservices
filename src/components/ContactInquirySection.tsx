import React from 'react';
type Props = { preselectedService?: string; id?: string };
export const ContactInquirySection: React.FC<Props> = ({ id = 'contact' }) => (
  <section id={id} className="py-10 text-white">
    <h2 className="text-2xl font-bold">Contact STA Team</h2>
    <p className="mt-2 text-sm text-slate-300">Reach out directly for tax and accounting help.</p>
  </section>
);
