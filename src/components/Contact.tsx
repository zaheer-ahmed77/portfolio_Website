"use client";

import { useEffect, useRef, useState } from "react";
import { PROFILE } from "@/data/content";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import {
  AlertIcon,
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  GithubMark,
  LinkedinMark,
  SendIcon,
  SpinnerIcon,
} from "./Icons";

type Errors = { name: string; email: string; message: string };
type Status = "idle" | "sending" | "sent" | "demo" | "error";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LIMITS = { name: 100, email: 254, message: 5000 };

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState(""); // honeypot — humans never see it
  const [errors, setErrors] = useState<Errors>({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [serverMsg, setServerMsg] = useState("");
  const [copied, setCopied] = useState(false);
  const timers = useRef<number[]>([]);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((t) => window.clearTimeout(t));
  }, []);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      later(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable — mailto link still works */
    }
  };

  const validate = () => {
    const next: Errors = { name: "", email: "", message: "" };
    if (!name.trim()) next.name = "Required.";
    else if (name.trim().length > LIMITS.name) next.name = `Keep it under ${LIMITS.name} characters.`;
    if (!email.trim()) next.email = "Required — so I can reply.";
    else if (!EMAIL_RE.test(email.trim())) next.email = "Enter a valid email address.";
    if (!message.trim()) next.message = "Required.";
    else if (message.trim().length > LIMITS.message)
      next.message = `Keep it under ${LIMITS.message} characters.`;
    setErrors(next);
    if (next.name) nameRef.current?.focus();
    else if (next.email) emailRef.current?.focus();
    else if (next.message) messageRef.current?.focus();
    return !next.name && !next.email && !next.message;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending" || !validate()) return;
    setStatus("sending");
    setServerMsg("");
    try {
      const res = await fetch("/api/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          company,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { message?: string; demo?: boolean };
      if (res.ok && data.demo) {
        setStatus("demo");
        return;
      }
      if (!res.ok) throw new Error(data.message || "Request failed");
      setStatus("sent");
      setName(""); setEmail(""); setMessage("");
      later(() => setStatus("idle"), 9000);
    } catch (err) {
      setStatus("error");
      setServerMsg(
        err instanceof Error && err.message !== "Request failed"
          ? err.message
          : "Message could not be sent. Please retry, or write directly to the email at left."
      );
    }
  };

  const err = (id: string, m: string) =>
    m ? (
      <p id={id} className="field-error" role="alert">
        <AlertIcon size={14} /> {m}
      </p>
    ) : null;

  const rows: { label: string; value: string; href?: string; action?: React.ReactNode }[] = [
    {
      label: "Email",
      value: PROFILE.email,
      href: `mailto:${PROFILE.email}`,
      action: (
        <button type="button" className="copy-btn" onClick={copyEmail} aria-live="polite">
          {copied ? <><CheckIcon size={14} /> Copied</> : <><CopyIcon size={14} /> Copy</>}
        </button>
      ),
    },
    { label: "Phone", value: PROFILE.phone, href: `tel:${PROFILE.phone.replace(/\s+/g, "")}` },
    { label: "Location", value: PROFILE.location },
    {
      label: "CV",
      value: "Zaheer_Ahmed_Resume.pdf",
      href: PROFILE.resume,
    },
  ];

  return (
    <section id="contact" className="section section-contact">
      <div className="wrap-wide">
        <SectionHead
          num="05"
          label="Contact"
          title={<>Let&apos;s build<br />something <em>serious</em><span className="title-dot">.</span></>}
          note="Direct lines below — or the form"
        />

        <div className="contact-grid">
          <Reveal>
            <div>
              <table className="contact-table">
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.label}>
                      <th scope="row">{r.label}</th>
                      <td>
                        {r.href ? (
                          r.label === "CV" ? (
                            <a href={r.href} download="Zaheer_Ahmed_Resume.pdf">{r.value}</a>
                          ) : (
                            <a href={r.href}>{r.value}</a>
                          )
                        ) : (
                          r.value
                        )}
                      </td>
                      <td className="contact-table-action">{r.action ?? null}</td>
                    </tr>
                  ))}
                  <tr>
                    <th scope="row">GitHub</th>
                    <td colSpan={2}>
                      <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
                        <GithubMark size={15} /> @{PROFILE.githubHandle} <ArrowUpRightIcon size={13} />
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">LinkedIn</th>
                    <td colSpan={2}>
                      <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                        <LinkedinMark size={15} /> in/zaheer-ahmed77 <ArrowUpRightIcon size={13} />
                      </a>
                    </td>
                  </tr>
                </tbody>
              </table>
              <p className="contact-hint">
                Prefer email? The copy button puts it on your clipboard. For
                project briefs, the form keeps everything in one thread.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="form-box">
              {status === "sent" && (
                <p className="form-banner banner-ok" role="status">
                  <CheckIcon size={15} /> <span><strong>Message sent.</strong> I&apos;ll get back to you as soon as I can.</span>
                </p>
              )}
              {status === "demo" && (
                <p className="form-banner banner-demo" role="status">
                  <AlertIcon size={15} /> <span><strong>Demo mode:</strong> form is wired to <code>/api/email</code> — add Resend env keys (see <code>.env.example</code>) to make delivery real.</span>
                </p>
              )}
              {status === "error" && (
                <p className="form-banner banner-err" role="alert">
                  <AlertIcon size={15} /> <span>{serverMsg}</span>
                </p>
              )}

              <form onSubmit={onSubmit} noValidate className="contact-form">
                <div className="field">
                  <label htmlFor="z-name">Your name</label>
                  {err("z-name-error", errors.name)}
                  <input
                    ref={nameRef}
                    id="z-name" type="text" autoComplete="name" placeholder="Full name"
                    required maxLength={LIMITS.name}
                    value={name}
                    onChange={(e) => { setName(e.target.value); if (errors.name) setErrors((p) => ({ ...p, name: "" })); }}
                    className={errors.name ? "is-invalid" : ""}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "z-name-error" : undefined}
                  />
                </div>
                <div className="field">
                  <label htmlFor="z-email">Your email</label>
                  {err("z-email-error", errors.email)}
                  <input
                    ref={emailRef}
                    id="z-email" type="email" autoComplete="email" inputMode="email"
                    placeholder="you@example.com"
                    required maxLength={LIMITS.email}
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); if (errors.email) setErrors((p) => ({ ...p, email: "" })); }}
                    className={errors.email ? "is-invalid" : ""}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "z-email-error" : undefined}
                  />
                </div>
                <div className="field field-full">
                  <label htmlFor="z-message">Your message</label>
                  {err("z-message-error", errors.message)}
                  <textarea
                    ref={messageRef}
                    id="z-message" rows={5}
                    placeholder="Hello Zaheer, I'd like to discuss…"
                    required maxLength={LIMITS.message}
                    value={message}
                    onChange={(e) => { setMessage(e.target.value); if (errors.message) setErrors((p) => ({ ...p, message: "" })); }}
                    className={errors.message ? "is-invalid" : ""}
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? "z-message-error" : undefined}
                  />
                </div>
                {/* Honeypot: hidden from people, tempting to bots. */}
                <div className="field-honeypot" aria-hidden="true">
                  <label htmlFor="z-company">Company</label>
                  <input
                    id="z-company" type="text" tabIndex={-1} autoComplete="off"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                  />
                </div>
                <button type="submit" className="cta-btn cta-solid form-submit" disabled={status === "sending"}>
                  {status === "sending" ? (<><SpinnerIcon size={16} /> Sending…</>) : (<><SendIcon size={16} /> Send message</>)}
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
