import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../utils/whatsapp';

export function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });

  const onSubmit = (event) => {
    event.preventDefault();
    const inquiry = [
      'Hi Kalash Jewellers, I would like to make an inquiry.',
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.email ? `Email: ${form.email}` : null,
      `Requirement: ${form.message}`,
    ].filter(Boolean).join('\n');
    window.location.assign(getWhatsAppUrl(inquiry));
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="font-serif text-4xl font-bold">Contact Us</h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">Share your requirement and our team will get back to you.</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div className="space-y-4 rounded-2xl border border-sand-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <p className="flex items-start gap-2"><MapPin className="mt-1 h-4 w-4 text-brand-600" /> Shop no 15, Uma Shiv Corner, Sector 19, Kamothe, Navi Mumbai - 410209</p>
          <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-brand-600" /> +91 91377 51526</p>
          <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-brand-600" /> support@kalashjewellers.com</p>
          <p className="flex items-center gap-2"><Clock className="h-4 w-4 text-brand-600" /> Saturday-Thursday: 10:00 AM - 09:30 PM (Friday Closed)</p>
          <a href={getWhatsAppUrl('Hi Kalash Jewellers, I would like to know more about your jewellery collection.')} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1f9d55] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#178447]">
            <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
          </a>
        </div>

        <form onSubmit={onSubmit} className="rounded-2xl border border-sand-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="grid gap-4">
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              aria-label="Your name"
              placeholder="Your Name"
              className="rounded-lg border border-sand-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900"
            />
            <input
              required
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              aria-label="Phone number"
              placeholder="Phone Number"
              className="rounded-lg border border-sand-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900"
            />
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              aria-label="Email address"
              placeholder="Email (optional)"
              className="rounded-lg border border-sand-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900"
            />
            <textarea
              required
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              aria-label="Your requirement"
              placeholder="Tell us what you are looking for"
              className="rounded-lg border border-sand-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900"
            />
            <button className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#1f9d55] px-5 py-3 text-sm font-semibold text-white hover:bg-[#178447]">
              <MessageCircle className="h-4 w-4" /> Send on WhatsApp
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
