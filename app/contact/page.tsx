'use client';

import { useState } from 'react';
import { ArrowRight, Check, Mail, Phone } from 'lucide-react';
import { contact, whatsappUrl } from '@/lib/data';

export default function Contact() {
  const [messageUrl, setMessageUrl] = useState<string | null>(null);
  const enquiry = 'Hello TIMS TECH, I would like to make an enquiry.';
  return <main className="page-main"><div className="wrap">
    <div className="page-heading"><div><span className="eyebrow">CONTACT TIMS TECH</span><h1>How can we help?</h1><p>Product, repair, software or network question? Send us a message.</p></div><span className="catalog-mark">TT / 04</span></div>
    <div className="contact-layout"><aside className="contact-info"><span className="eyebrow eyebrow-light">GET IN TOUCH</span><h2>We are here to help.</h2><p>Call or email us, or send a message on WhatsApp.</p><a href={`mailto:${contact.email}`}><Mail/>{contact.email}</a>{contact.phones.map(phone => <div className="contact-phone" key={phone}><Phone/>{phone}</div>)}<a className="contact-whatsapp-link" href={whatsappUrl(enquiry)} target="_blank" rel="noreferrer"><span>Chat with us on WhatsApp</span><ArrowRight size={21}/></a></aside>
    <div className="form-panel contact-form-panel">{messageUrl ? <div className="success-note"><Check/> Your message is ready. Open WhatsApp to review and send it.<br/><a className="text-link" href={messageUrl} target="_blank" rel="noreferrer">Open WhatsApp <ArrowRight size={19}/></a></div> : <form className="site-form" onSubmit={event => {event.preventDefault(); const form = new FormData(event.currentTarget); const message = `Hello TIMS TECH, I have an enquiry.\nName: ${form.get('name')}\nEmail: ${form.get('email')}\nTopic: ${form.get('topic')}\nMessage: ${form.get('message')}`; setMessageUrl(whatsappUrl(message));}}><h2>Send us a message</h2><label>Your name<input name="name" required placeholder="Your name"/></label><label>Email address<input name="email" required type="email" placeholder="you@example.com"/></label><label>What can we help with?<select name="topic" defaultValue="General question"><option>General question</option><option>Product enquiry</option><option>Service enquiry</option><option>Delivery question</option></select></label><label>Your message<textarea name="message" required rows={5} placeholder="Tell us what you need help with"/></label><button className="button button-primary">Prepare WhatsApp message <ArrowRight size={19}/></button><small>Your WhatsApp message will be ready for you to review and send.</small></form>}</div></div>
  </div></main>;
}
