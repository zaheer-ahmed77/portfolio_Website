"use client";

import React, { useState } from "react";
import Icon from "@/components/ui/Icon";
import EmailSuccess from "@/components/cards/EmailSuccess";
import User from "@/data/user.json";

interface FormErrors {
  nameError: boolean;
  emailError: boolean;
  emailErrorMessage: string;
  messageError: boolean;
}

const CONTACT_INFO = [
  {
    id: "contact-email",
    icon: "ic:outline-email",
    label: "Email",
    value: User.contact.email,
    href: `mailto:${User.contact.email}`,
  },
  {
    id: "contact-phone",
    icon: "tabler:phone",
    label: "Phone",
    value: User.contact.phone,
    href: `tel:${User.contact.phone}`,
  },
  {
    id: "contact-location",
    icon: "tdesign:location",
    label: "Location",
    value: User.location,
    href: undefined,
  },
];

const SOCIAL_LINKS = [
  {
    id: "contact-github",
    icon: "lucide:github",
    href: User.social.github.url,
    label: "GitHub",
    hoverClass: "hover:text-[#F8FAFC] hover:border-white/25",
  },
  {
    id: "contact-linkedin",
    icon: "meteor-icons:linkedin",
    href: User.social.linkedin,
    label: "LinkedIn",
    hoverClass: "hover:text-[#60A5FA] hover:border-blue-500/35",
  },
];

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({
    nameError: false,
    emailError: false,
    emailErrorMessage: "",
    messageError: false,
  });
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const userFirstName = User.name?.split(" ")[0];

  const validateAndSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim()) {
      setErrors((p) => ({ ...p, nameError: true }));
      return;
    }
    if (!email.trim()) {
      setErrors((p) => ({
        ...p,
        emailError: true,
        emailErrorMessage: "This field is required",
      }));
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrors((p) => ({
        ...p,
        emailError: true,
        emailErrorMessage: "Please enter a valid email address",
      }));
      return;
    }
    if (!message.trim()) {
      setErrors((p) => ({ ...p, messageError: true }));
      return;
    }

    setIsSubmitting(true);

    fetch("/api/email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, message }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Request failed");
        return res.json();
      })
      .then(() => {
        setName("");
        setEmail("");
        setMessage("");
        setIsSuccess(true);
        setTimeout(() => setIsSuccess(false), 10000);
      })
      .catch(console.error)
      .finally(() => setIsSubmitting(false));
  };

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-24 bg-[#faf8ff] dark:bg-[#07060f] overflow-hidden"
    >
      {/* Accent */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-violet-900/5 to-transparent dark:block hidden"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 right-0 w-96 h-96 bg-violet-600/6 rounded-full blur-[130px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section header */}
        <div>
          <p className="section-label">Let&apos;s talk</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-[#1e1b4b] dark:text-[#f1f5f9] tracking-tight">
            Get In{" "}
            <span className="gradient-text">Touch</span>
          </h2>
        </div>

        {/* Two-column layout */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16 items-start">

          {/* ── Left: Info panel ──────────────────────────── */}
          <div className="lg:col-span-2 space-y-8">
            <p className="text-[#475569] dark:text-[#64748B] leading-relaxed">
              Have a project in mind, want to collaborate, or just want to say
              hello? My inbox is always open — I&apos;ll get back to you as soon as I can.
            </p>

            {/* Contact details */}
            <div className="space-y-5">
              {CONTACT_INFO.map((item) => (
                <div key={item.id} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                    <Icon icon={item.icon} className="w-4.5 h-4.5 text-indigo-400" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-1">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        id={item.id}
                        href={item.href}
                        className="text-sm text-[#0F172A] dark:text-[#CBD5E1] hover:text-indigo-500 dark:hover:text-[#818CF8] transition-colors duration-200 break-all"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm text-[#0F172A] dark:text-[#CBD5E1]">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social links */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-4">
                Connect with me
              </p>
              <div className="flex gap-3">
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.id}
                    id={link.id}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-white/8 dark:border-white/8 border-[#E2E8F0] bg-transparent text-[#64748B] transition-all duration-200 text-sm font-medium ${link.hoverClass}`}
                  >
                    <Icon icon={link.icon} className="w-4 h-4" />
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* ── Right: Contact form ───────────────────────── */}
          <div className="lg:col-span-3">
            <div className="card-surface p-7 sm:p-8 rounded-2xl">
              <h3 className="text-xl font-bold font-display text-[#0F172A] dark:text-[#F8FAFC] mb-6">
                Send me a message
              </h3>

              {isSuccess && <EmailSuccess />}

              <form
                onSubmit={validateAndSubmit}
                noValidate
                className="space-y-5"
              >
                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-2"
                  >
                    Your Name
                  </label>
                  {errors.nameError && (
                    <p role="alert" className="text-red-400 text-xs mb-1.5 flex items-center gap-1">
                      <Icon icon="lucide:alert-circle" className="w-3 h-3" />
                      This field is required
                    </p>
                  )}
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.nameError)
                        setErrors((p) => ({ ...p, nameError: false }));
                    }}
                    placeholder="John Doe"
                    autoComplete="name"
                    className={`form-input ${errors.nameError ? "error" : ""}`}
                    aria-invalid={errors.nameError}
                    aria-describedby={errors.nameError ? "name-error" : undefined}
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email-input"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-2"
                  >
                    Your Email
                  </label>
                  {errors.emailError && (
                    <p role="alert" className="text-red-400 text-xs mb-1.5 flex items-center gap-1">
                      <Icon icon="lucide:alert-circle" className="w-3 h-3" />
                      {errors.emailErrorMessage}
                    </p>
                  )}
                  <input
                    id="contact-email-input"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.emailError)
                        setErrors((p) => ({ ...p, emailError: false }));
                    }}
                    placeholder="john@example.com"
                    autoComplete="email"
                    className={`form-input ${errors.emailError ? "error" : ""}`}
                    aria-invalid={errors.emailError}
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-2"
                  >
                    Your Message
                  </label>
                  {errors.messageError && (
                    <p role="alert" className="text-red-400 text-xs mb-1.5 flex items-center gap-1">
                      <Icon icon="lucide:alert-circle" className="w-3 h-3" />
                      This field is required
                    </p>
                  )}
                  <textarea
                    id="contact-message"
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.messageError)
                        setErrors((p) => ({ ...p, messageError: false }));
                    }}
                    placeholder={`Hello ${userFirstName}, I'd love to discuss a project with you...`}
                    rows={5}
                    className={`form-input resize-none ${errors.messageError ? "error" : ""}`}
                    aria-invalid={errors.messageError}
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  id="contact-submit"
                  disabled={isSubmitting}
                  className="w-full btn-primary disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
                  aria-disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Icon
                        icon="lucide:loader-2"
                        className="w-4 h-4 animate-spin"
                        aria-hidden="true"
                      />
                      Sending…
                    </>
                  ) : (
                    <>
                      <Icon icon="lucide:send" className="w-4 h-4" aria-hidden="true" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
