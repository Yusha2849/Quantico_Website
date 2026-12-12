import React, { useEffect, useState } from 'react';
import { CheckCircle2, Mail, MessageCircle, Send } from 'lucide-react';
import contactData from '../data/contactData.json';
import siteConfig from '../data/siteConfig.json';

interface QuoteFormProps {
  initialService?: string;
  compact?: boolean;
  onSuccess?: () => void;
}

interface FormValues {
  name: string;
  phone: string;
  email: string;
  service: string;
  area: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  service?: string;
  area?: string;
}

function resolveServiceOption(input?: string): string {
  if (!input) return '';
  const options = contactData.form.serviceOptions;
  if (options.includes(input)) return input;
  const lower = input.toLowerCase();
  const match = options.find(
    (opt) => opt.toLowerCase().includes(lower) || lower.includes(opt.toLowerCase().split(' ')[0])
  );
  return match || input;
}

export function QuoteForm({ initialService = '', compact = false, onSuccess }: QuoteFormProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    email: '',
    service: resolveServiceOption(initialService),
    area: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialService) {
      setValues((prev) => ({ ...prev, service: resolveServiceOption(initialService) }));
    }
  }, [initialService]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const phoneDigits = values.phone.replace(/[^\d+]/g, '');
    if (phoneDigits.length < 9) {
      nextErrors.phone = 'Please enter a valid contact number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.service) {
      nextErrors.service = 'Please choose a service.';
    }
    if (values.area.trim().length < 2) {
      nextErrors.area = 'Please enter your suburb or area.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    if (onSuccess) onSuccess();
  };

  const whatsappSummary = encodeURIComponent(
    `Hello Quantico Security, I would like a quote.\nName: ${values.name}\nPhone: ${values.phone}\nEmail: ${values.email}\nService: ${values.service}\nArea: ${values.area}\nDetails: ${values.message || 'N/A'}`
  );

  const mailtoSubject = encodeURIComponent(`Quote Request: ${values.service} (${values.area})`);
  const mailtoBody = encodeURIComponent(
    `Name: ${values.name}\nPhone: ${values.phone}\nEmail: ${values.email}\nService Needed: ${values.service}\nArea / Suburb: ${values.area}\n\nDetails:\n${values.message}`
  );

  if (submitted) {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8 space-y-5">
        <div className="flex items-start gap-3.5">
          <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1.5">
            <h3 className="text-lg font-bold text-slate-900">
              {contactData.form.successTitle}
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              {contactData.form.successMessage}
            </p>
          </div>
        </div>

        <div className="rounded-lg bg-white border border-slate-200 p-4 text-sm text-slate-700 space-y-1">
          <p><span className="font-semibold text-slate-900">Name:</span> {values.name}</p>
          <p><span className="font-semibold text-slate-900">Service:</span> {values.service}</p>
          <p><span className="font-semibold text-slate-900">Area:</span> {values.area}</p>
          <p className="tabular-nums"><span className="font-semibold text-slate-900">Phone:</span> {values.phone}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`${siteConfig.contact.whatsappHref}?text=${whatsappSummary}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0e4da4] text-white text-sm font-semibold hover:bg-[#082452] transition-colors"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>WhatsApp Sales Department</span>
          </a>
          <a
            href={`mailto:${siteConfig.contact.salesEmail}?subject=${mailtoSubject}&body=${mailtoBody}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-800 text-sm font-semibold hover:bg-slate-50 transition-colors"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            <span>Email Sales ({siteConfig.contact.salesEmail})</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setValues({ name: '', phone: '', email: '', service: '', area: '', message: '' });
            }}
            className="text-sm font-medium text-slate-600 hover:text-slate-900 underline underline-offset-4 cursor-pointer ml-auto"
          >
            Submit another enquiry
          </button>
        </div>
      </div>
    );
  }

  const fields = contactData.form.fields;

  return (
    <form onSubmit={handleSubmit} noValidate className={compact ? 'space-y-4' : 'space-y-5'}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="quote-name" className="block text-sm font-semibold text-slate-800 mb-1.5">
            {fields.nameLabel} <span className="text-[#0e4da4]">*</span>
          </label>
          <input
            id="quote-name"
            type="text"
            required
            value={values.name}
            onChange={(e) => setValues({ ...values, name: e.target.value })}
            placeholder={fields.namePlaceholder}
            className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#00b8e6] ${
              errors.name ? 'border-red-500' : 'border-slate-300'
            }`}
          />
          {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="quote-phone" className="block text-sm font-semibold text-slate-800 mb-1.5">
            {fields.phoneLabel} <span className="text-[#0e4da4]">*</span>
          </label>
          <input
            id="quote-phone"
            type="tel"
            required
            value={values.phone}
            onChange={(e) => setValues({ ...values, phone: e.target.value })}
            placeholder={fields.phonePlaceholder}
            className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-slate-900 bg-white tabular-nums focus:outline-none focus:ring-2 focus:ring-[#00b8e6] ${
              errors.phone ? 'border-red-500' : 'border-slate-300'
            }`}
          />
          {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="quote-email" className="block text-sm font-semibold text-slate-800 mb-1.5">
            {fields.emailLabel} <span className="text-[#0e4da4]">*</span>
          </label>
          <input
            id="quote-email"
            type="email"
            required
            value={values.email}
            onChange={(e) => setValues({ ...values, email: e.target.value })}
            placeholder={fields.emailPlaceholder}
            className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#00b8e6] ${
              errors.email ? 'border-red-500' : 'border-slate-300'
            }`}
          />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="quote-area" className="block text-sm font-semibold text-slate-800 mb-1.5">
            {fields.areaLabel} <span className="text-[#0e4da4]">*</span>
          </label>
          <input
            id="quote-area"
            type="text"
            required
            value={values.area}
            onChange={(e) => setValues({ ...values, area: e.target.value })}
            placeholder={fields.areaPlaceholder}
            className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#00b8e6] ${
              errors.area ? 'border-red-500' : 'border-slate-300'
            }`}
          />
          {errors.area && <p className="mt-1 text-xs text-red-600">{errors.area}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="quote-service" className="block text-sm font-semibold text-slate-800 mb-1.5">
          {fields.serviceLabel} <span className="text-[#0e4da4]">*</span>
        </label>
        <select
          id="quote-service"
          required
          value={values.service}
          onChange={(e) => setValues({ ...values, service: e.target.value })}
          className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#00b8e6] ${
            errors.service ? 'border-red-500' : 'border-slate-300'
          }`}
        >
          <option value="">{fields.servicePlaceholder}</option>
          {contactData.form.serviceOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errors.service && <p className="mt-1 text-xs text-red-600">{errors.service}</p>}
      </div>

      <div>
        <label htmlFor="quote-message" className="block text-sm font-semibold text-slate-800 mb-1.5">
          {fields.messageLabel}
        </label>
        <textarea
          id="quote-message"
          rows={compact ? 3 : 4}
          value={values.message}
          onChange={(e) => setValues({ ...values, message: e.target.value })}
          placeholder={fields.messagePlaceholder}
          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#00b8e6]"
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#0e4da4] hover:bg-[#082452] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
          <span>{contactData.form.submitLabel}</span>
        </button>
        <p className="text-xs text-slate-500 tabular-nums">
          Or call <a href={siteConfig.contact.phoneHref} className="font-semibold text-[#0e4da4] hover:underline">{siteConfig.contact.phoneDisplay}</a> directly
        </p>
      </div>
    </form>
  );
}
