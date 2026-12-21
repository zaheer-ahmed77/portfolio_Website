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
    icon: "lucide:mail",
    label: "Email",
    value: User.contact.email,
    href: `mailto:${User.contact.email}`,
  },
  {
    id: "contact-phone",
    icon: "lucide:phone",
    label: "Phone",
    value: User.contact.phone,
    href: `tel:${User.contact.phone.replace(/\s+/g, "")}`,
  },
  {
    id: "contact-location",
    icon: "lucide:map-pin",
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
    hoverClass: "hover:text-[#1d1d1f] hover:border-black/20",
  },
  {
    id: "contact-linkedin",
    icon: "lucide:linkedin",
    href: User.social.linkedin,
    label: "LinkedIn",
    hoverClass: "hover:text-[#0a66c2] hover:border-[#0a66c2]/35",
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
      className="relative py-[var(--section-y)] bg-white overflow-hidden"
    >
      {/* Accent */}
      <div
        className="aurora bottom-0 right-[-4%] w-96 h-96 bg-[#bfdbfe]/45"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section header */}
        <div>
          <p className="section-label">Let&apos;s talk</p>
          <h2 className="text-headline text-[#1d1d1f]">
            Get In <span className="gradient-text">Touch</span>
          </h2>
        </div>

        {/* Two-column layout */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16 items-start">
          {/* ── Left: Info panel ──────────────────────────── */}
          <div className="lg:col-span-2 space-y-8">
            <p className="text-[#5f5f63] text-body">
              Have a project in mind, want to collaborate, or just want to say
              hello? My inbox is always open — I&apos;ll get back to you as soon
              as I can.
            </p>

            {/* Contact details — iOS grouped list */}
            <div className="rounded-[20px] border border-black/[0.06] bg-[#f5f5f7] overflow-hidden">
              {CONTACT_INFO.map((item, i) => (
                <div
                  key={item.id}
                  className={`flex items-start gap-4 px-5 py-4 ${
                    i > 0 ? "border-t border-black/[0.06]" : ""
                  }`}
                >
                  <div className="flex-shrink-0 w-9 h-9 rounded-full bg-white border border-black/[0.06] shadow-sm flex items-center justify-center">
                    <Icon
                      icon={item.icon}
                      className="w-4 h-4 text-[#6d28d9]"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#86868b] mb-0.5">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        id={item.id}
                        href={item.href}
                        className="text-sm text-[#1d1d1f] font-medium hover:text-[#6d28d9] transition-colors duration-200 break-all cursor-pointer"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm text-[#1d1d1f] font-medium">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social links */}
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#86868b] mb-4">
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
                    className={`inline-flex items-center gap-2.5 px-5 py-3 rounded-full border border-black/[0.08] bg-white text-[#5f5f63] shadow-sm transition-all duration-200 text-sm font-medium min-h-11 cursor-pointer ${link.hoverClass} hover:shadow-md hover:-translate-y-0.5`}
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
            <div className="card-surface p-7 sm:p-8 rounded-[22px]">
              <h3 className="text-xl font-bold text-[#1d1d1f] tracking-tight mb-6">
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
                    className="block text-[13px] font-semibold text-[#3a3a3c] mb-2"
                  >
                    Your Name
                  </label>
                  {errors.nameError && (
                    <p
                      role="alert"
                      className="text-[#b91c1c] text-xs mb-1.5 flex items-center gap-1"
                    >
                      <Icon
                        icon="lucide:alert-circle"
                        className="w-3.5 h-3.5"
                        aria-hidden="true"
                      />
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
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email-input"
                    className="block text-[13px] font-semibold text-[#3a3a3c] mb-2"
                  >
                    Your Email
                  </label>
                  {errors.emailError && (
                    <p
                      role="alert"
                      className="text-[#b91c1c] text-xs mb-1.5 flex items-center gap-1"
                    >
                      <Icon
                        icon="lucide:alert-circle"
                        className="w-3.5 h-3.5"
                        aria-hidden="true"
                      />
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
                        setErrors((p) => ({
                          ...p,
                          emailError: false,
                          emailErrorMessage: "",
                        }));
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
                    className="block text-[13px] font-semibold text-[#3a3a3c] mb-2"
                  >
                    Your Message
                  </label>
                  {errors.messageError && (
                    <p
                      role="alert"
                      className="text-[#b91c1c] text-xs mb-1.5 flex items-center gap-1"
                    >
                      <Icon
                        icon="lucide:alert-circle"
                        className="w-3.5 h-3.5"
                        aria-hidden="true"
                      />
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
                    className={`form-input resize-none ${
                      errors.messageError ? "error" : ""
                    }`}
                    aria-invalid={errors.messageError}
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  id="contact-submit"
                  disabled={isSubmitting}
                  className="w-full btn-primary"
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
                      <Icon
                        icon="lucide:send"
                        className="w-4 h-4"
                        aria-hidden="true"
                      />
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
