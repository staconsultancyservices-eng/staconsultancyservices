import React, { useState } from 'react';
export function ContactInquirySection({ id = 'contact' }: { id?: string; preselectedService?: string }) {
  const [channel, setChannel] = useState('WhatsApp');
  const onSend = (e: React.FormEvent<HTMLFormElement>) => { e.preventDefault(); fetch('/', { method: 'POST', body: new URLSearchParams(new FormData(e.currentTarget) as never) }); };
  return <section id={id}><form name="inquiry" method="POST" onSubmit={onSend}><input name="client" required /><input name="tel" required /><input name="replyVia" type="hidden" value={channel} /><button type="button" onClick={() => setChannel('Call')}>Call</button><textarea name="note" /><button type="submit">Send</button></form></section>;
}
