import { useState } from 'react';
import type { FormEvent } from 'react';
import { Check, ExternalLink, Send } from 'lucide-react';
import type { BrandConfig, ContactSectionConfig } from '../types/content';
import { GoldDivider } from './IslamicOrnament';
import { ScrollReveal } from './ScrollReveal';

interface ContactSectionProps {
  contact: ContactSectionConfig;
  brand: BrandConfig;
}

interface FormState {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const INITIAL_FORM: FormState = { name: '', email: '', message: '' };

function validateForm(values: FormState): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Please write a short message (at least 10 characters).';
  }
  return errors;
}

export function ContactSection({ contact, brand }: ContactSectionProps) {
  const [values, setValues] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateForm(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setSubmitted(true);
    setValues(INITIAL_FORM);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-16 overflow-x-clip border-t border-[#d4af37]/15 bg-[#040c09] py-20 sm:scroll-mt-[72px] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Contact Details */}
          <ScrollReveal variant="left" className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#d4af37]">
              Get in Touch
            </p>
            <h2
              id="contact-heading"
              className="mt-3 font-display text-[clamp(2rem,3.4vw,2.9rem)] font-semibold leading-tight text-[#f5f0e6]"
            >
              {contact.heading}
            </h2>
            <GoldDivider align="left" className="my-5" />
            <p className="max-w-md text-sm leading-7 text-[#c8c1b2] sm:text-base">
              {contact.description}
            </p>

            <div className="mt-9 border-t border-[#d4af37]/15 pt-7">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#d4af37]">
                {contact.channelLabel}
              </p>
              <a
                href={brand.youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 inline-flex items-center gap-2 font-display text-2xl font-medium text-[#f5f0e6] transition-colors hover:text-[#e7cb6d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37]"
              >
                <span>youtube.com/{brand.youtubeHandle}</span>
                <ExternalLink className="h-4 w-4 text-[#d4af37]" aria-hidden="true" />
              </a>
              <p className="mt-2 text-sm text-[#c8c1b2]">{brand.tagline}</p>
            </div>
          </ScrollReveal>

          {/* Validated Inquiry Form */}
          <ScrollReveal
            variant="right"
            delay={120}
            className="rounded-sm border border-[#d4af37]/20 bg-[#071a14] p-6 sm:p-8 lg:col-span-7"
          >
            {submitted ? (
              <div className="flex h-full min-h-[280px] flex-col items-center justify-center text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d4af37]/60 bg-[#0a3427] text-[#e7cb6d]">
                  <Check className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-semibold text-[#f5f0e6]">
                  Message Noted
                </h3>
                <p className="mt-2 max-w-md text-sm leading-6 text-[#c8c1b2]">
                  JazakAllah Khair for reaching out to {brand.name}. For the
                  fastest response right now, please also connect with us on our
                  YouTube channel.
                </p>
                <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="inline-flex min-h-11 items-center justify-center rounded-sm border border-[#d4af37]/40 px-5 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#e7cb6d] transition-colors hover:border-[#d4af37] hover:bg-[#0a3427]"
                  >
                    Send Another Note
                  </button>
                  <a
                    href={brand.youtubeChannelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm bg-[#d4af37] px-5 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#040c09] transition-colors hover:bg-[#e7cb6d]"
                  >
                    <span>Visit YouTube</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium tracking-[0.12em] uppercase text-[#dfd8c8]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) {
                          setErrors((prev) => ({ ...prev, name: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.name)}
                      className="mt-2 block w-full rounded-sm border border-[#d4af37]/25 bg-[#040c09] px-4 py-3 text-sm text-[#f5f0e6] placeholder:text-[#c8c1b2]/50 focus:border-[#d4af37] focus:outline-none focus:ring-1 focus:ring-[#d4af37]"
                      placeholder="Full name"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-[#e7cb6d]" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium tracking-[0.12em] uppercase text-[#dfd8c8]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) {
                          setErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.email)}
                      className="mt-2 block w-full rounded-sm border border-[#d4af37]/25 bg-[#040c09] px-4 py-3 text-sm text-[#f5f0e6] placeholder:text-[#c8c1b2]/50 focus:border-[#d4af37] focus:outline-none focus:ring-1 focus:ring-[#d4af37]"
                      placeholder="you@example.com"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#e7cb6d]" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium tracking-[0.12em] uppercase text-[#dfd8c8]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) {
                        setErrors((prev) => ({ ...prev, message: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.message)}
                    className="mt-2 block w-full resize-none rounded-sm border border-[#d4af37]/25 bg-[#040c09] px-4 py-3 text-sm text-[#f5f0e6] placeholder:text-[#c8c1b2]/50 focus:border-[#d4af37] focus:outline-none focus:ring-1 focus:ring-[#d4af37]"
                    placeholder="Share a Surah request, feedback, or greeting..."
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-[#e7cb6d]" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col items-start justify-between gap-4 pt-1 sm:flex-row sm:items-center">
                  <button
                    type="submit"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm bg-[#d4af37] px-7 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#040c09] transition-colors duration-200 hover:bg-[#e7cb6d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e7cb6d] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071a14]"
                  >
                    <span>Send Message</span>
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
