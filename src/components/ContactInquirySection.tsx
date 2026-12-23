import React, { useState } from 'react';
export function ContactInquirySection({ id = 'contact' }: { id?: string; preselectedService?: string }) {
  const [done, setDone] = useState(false);
  const send = (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    fetch('/', { method: 'POST', body: new URLSearchParams(new FormData(ev.currentTarget) as never) }).then(() => setDone(true));
  };
  return <section id={id}>{done ? <p>Sent.</p> : <form onSubmit={send}><input name="visitor" required /><button>Send</button></form>}</section>;
}
