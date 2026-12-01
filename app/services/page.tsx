'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check, Wrench } from 'lucide-react';
import { ServiceIcon } from '@/components/service-icon';
import { services, whatsappUrl } from '@/lib/data';

const commonIssues = [
  'My phone will not turn on',
  'My screen or charging is not working',
  'I need software or update help',
  'My SIM or network is not working',
];

export default function Services() {
  const [messageUrl, setMessageUrl] = useState<string | null>(null);
  return <main className="page-main"><div className="wrap">
    <div className="page-heading"><div><span className="eyebrow">PHONE HELP & REPAIRS</span><h1>Tell us what is wrong.</h1><p>Choose a service or tell us about the issue you are facing.</p></div><span className="catalog-mark">TT / 02</span></div>
    <div className="service-cards">{services.map((service, i) => <article className="service-card" key={service.title}><span className="service-number">0{i + 1}</span><span className="service-symbol"><ServiceIcon title={service.title} size={30}/></span><h2>{service.title}</h2><p>{service.body}</p><a href="#service-form" className="text-link">Ask about this service <ArrowUpRight size={18}/></a></article>)}</div>
    <section className="faq-section" aria-labelledby="common-issues-title"><span className="eyebrow">FAQ & COMMON ISSUES</span><h2 id="common-issues-title">What problem are you having?</h2><p>Choose the closest match, then tell us more in the enquiry form.</p><div className="faq-issue-grid">{commonIssues.map(issue => <Link href="#service-form" className="faq-issue" key={issue}><span>{issue}</span><ArrowRight size={20}/></Link>)}</div></section>
    <div className="notice-box"><span className="notice-icon"><Wrench size={25}/></span><p>Tell us your device model and what is happening. We will confirm the support available.</p></div>
    <div id="service-form" className="form-panel"><div><span className="eyebrow">SERVICE ENQUIRY</span><h2>Tell us about your issue.</h2><p>Share a few details and we will help with the next step.</p></div>{messageUrl ? <div className="success-note"><Check/> Your enquiry is ready. Open WhatsApp to review and send it.<br/><a className="text-link" href={messageUrl} target="_blank" rel="noreferrer">Open WhatsApp <ArrowRight size={18}/></a></div> : <form className="site-form" onSubmit={event => {event.preventDefault(); const form = new FormData(event.currentTarget); const message = `Hello TIMS TECH, I need help with my device.\nName: ${form.get('name')}\nPhone: ${form.get('phone')}\nDevice: ${form.get('brand')} ${form.get('model')}\nService: ${form.get('service')}\nIssue: ${form.get('issue')}`; setMessageUrl(whatsappUrl(message));}}><div className="form-grid"><label>Your name<input name="name" required placeholder="Your name"/></label><label>Phone number<input name="phone" required type="tel" placeholder="e.g. 080..."/></label><label>Device brand<input name="brand" required placeholder="e.g. Samsung"/></label><label>Device model<input name="model" required placeholder="e.g. Galaxy A54"/></label><label className="full-field">Service needed<select name="service" required defaultValue=""><option value="" disabled>Select a service</option>{services.map(s => <option key={s.title}>{s.title}</option>)}</select></label><label className="full-field">Tell us what is happening<textarea name="issue" required rows={5} placeholder="Describe the issue you are facing"/></label></div><button className="button button-primary">Prepare WhatsApp enquiry <ArrowRight size={19}/></button><small>Your WhatsApp message will be ready for you to review and send.</small></form>}</div>
  </div></main>;
}
