import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  TriangleAlert,
} from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { profile } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { ResumeButton } from "./ResumeButton";
import { Section } from "./Section";

const channels = [
  {
    icon: Mail,
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    hint: "Fastest reply",
  },
  { icon: Phone, label: "Phone", value: profile.phone, href: `tel:${profile.phoneHref}` },
  { icon: MapPin, label: "Location", value: profile.location, href: null },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "in/shivesh-vishwakarma",
    href: profile.linkedin,
  },
  {
    icon: Github,
    label: "GitHub",
    value: `github.com/${profile.githubHandle}`,
    href: profile.github,
  },
] as const;

type Fields = { name: string; email: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const EMPTY: Fields = { name: "", email: "", message: "" };

/** Deliberately permissive: the only real test of an email is delivering to it. */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(fields: Fields): Errors {
  const errors: Errors = {};

  if (fields.name.trim().length === 0) {
    errors.name = "Please enter your name.";
  } else if (fields.name.trim().length < 2) {
    errors.name = "That looks too short to be a name.";
  }

  if (fields.email.trim().length === 0) {
    errors.email = "Please enter an email address so I can reply.";
  } else if (!EMAIL.test(fields.email.trim())) {
    errors.email = "That email address is not valid.";
  }

  const message = fields.message.trim();
  if (message.length === 0) {
    errors.message = "Please add a message.";
  } else if (message.length < 12) {
    errors.message = "A little more detail will help me answer properly.";
  } else if (message.length > 2000) {
    errors.message = "Please keep it under 2000 characters.";
  }

  return errors;
}

export function Contact() {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "ready">("idle");
  const [copiedTarget, setCopiedTarget] = useState<"email" | "message" | null>(null);
  const uid = useId();

  const copyText = async (target: "email" | "message", text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedTarget(target);
      window.setTimeout(() => {
        setCopiedTarget((current) => (current === target ? null : current));
      }, 2000);
    } catch {
      // Clipboard unavailable in restricted context; ignore silently.
    }
  };

  const set =
    (key: keyof Fields) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = event.target.value;
      setFields((current) => {
        const next = { ...current, [key]: value };
        // Re-validate a field only once it has been blurred, so the form does not
        // shout at someone who is still typing their first character.
        if (touched[key]) setErrors(validate(next));
        return next;
      });
    };

  const blur = (key: keyof Fields) => () => {
    setTouched((current) => ({ ...current, [key]: true }));
    setErrors(validate(fields));
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate(fields);
    setErrors(found);
    setTouched({ name: true, email: true, message: true });

    if (Object.keys(found).length > 0) {
      setStatus("idle");
      const first = Object.keys(found)[0];
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }

    // No mail service is wired up, and claiming otherwise would be dishonest.
    // Compose a real message in the visitor's own mail client instead.
    const subject = `Portfolio message from ${fields.name.trim()}`;
    const body = `${fields.message.trim()}\n\n—\n${fields.name.trim()}\n${fields.email.trim()}`;
    setStatus("ready");
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  };

  const invalid = (key: keyof Fields) => Boolean(touched[key] && errors[key]);
  const charCount = fields.message.trim().length;
  const composedSubject = `Portfolio message from ${fields.name.trim()}`;
  const composedBody = `${fields.message.trim()}\n\n—\n${fields.name.trim()}\n${fields.email.trim()}`;
  const gmailHref = `https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(
    profile.email,
  )}&su=${encodeURIComponent(composedSubject)}&body=${encodeURIComponent(composedBody)}`;

  return (
    <Section
      id="contact"
      index="12"
      eyebrow="Contact"
      title="Let's talk about the work."
      description={`Based in ${profile.location}. ${profile.availability}.`}
    >
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
        {/* --------------------------------------------------------- channels */}
        <Reveal className="lg:col-span-5">
          <div className="surface-panel flex h-full flex-col overflow-hidden rounded-lg">
            <div className="border-b border-border px-5 py-3">
              <span className="meta-signal">Direct channels</span>
            </div>

            <ul className="divide-y divide-border">
              {channels.map((channel) => {
                const body = (
                  <>
                    <channel.icon
                      aria-hidden
                      className="mt-0.5 size-4 shrink-0 text-signal transition-colors duration-200"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="meta block">{channel.label}</span>
                      <span className="mt-1 block text-[13px] break-words text-foreground">
                        {channel.value}
                      </span>
                    </span>
                    {"hint" in channel && channel.hint ? (
                      <span className="meta shrink-0 self-center">{channel.hint}</span>
                    ) : null}
                  </>
                );

                return (
                  <li key={channel.label}>
                    {channel.href ? (
                      <a
                        href={channel.href}
                        target={channel.href.startsWith("http") ? "_blank" : undefined}
                        rel="noreferrer noopener"
                        className="flex items-start gap-3 px-5 py-3.5 transition-colors duration-200 hover:bg-surface-2"
                      >
                        {body}
                      </a>
                    ) : (
                      <div className="flex items-start gap-3 px-5 py-3.5">{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="mt-auto flex flex-wrap items-center gap-2.5 border-t border-border px-5 py-4">
              <ResumeButton variant="solid" size="md" className="flex-1" />
              <Link
                to="/resume"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border px-3.5 text-[13px] font-medium text-muted-foreground transition-colors duration-200 hover:border-signal/50 hover:text-signal"
              >
                <FileText aria-hidden className="size-4" />
                View
              </Link>
              <button
                type="button"
                onClick={() => copyText("email", profile.email)}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border px-3.5 text-[13px] font-medium text-muted-foreground transition-colors duration-200 hover:border-signal/50 hover:text-signal"
              >
                {copiedTarget === "email" ? (
                  <>
                    <Check aria-hidden className="size-4 text-signal" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy aria-hidden className="size-4" />
                    Copy email
                  </>
                )}
              </button>
            </div>
          </div>
        </Reveal>

        {/* ------------------------------------------------------------- form */}
        <Reveal delay={90} className="lg:col-span-7">
          <form
            noValidate
            onSubmit={onSubmit}
            className="surface-panel flex h-full flex-col overflow-hidden rounded-lg"
          >
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-border px-5 py-3">
              <span className="meta-signal">Send a message</span>
              <span className="meta">compose</span>
            </div>

            <div className="grid flex-1 gap-5 p-5 sm:grid-cols-2 sm:p-6">
              <Field
                id={`${uid}-name`}
                label="Name"
                error={touched.name ? errors.name : undefined}
                className="sm:col-span-1"
              >
                <input
                  id={`${uid}-name`}
                  name="name"
                  value={fields.name}
                  onChange={set("name")}
                  onBlur={blur("name")}
                  autoComplete="name"
                  maxLength={80}
                  placeholder="Your name"
                  aria-invalid={invalid("name")}
                  aria-describedby={errors.name && touched.name ? `${uid}-name-error` : undefined}
                  className={inputClass(invalid("name"))}
                />
              </Field>

              <Field
                id={`${uid}-email`}
                label="Email"
                error={touched.email ? errors.email : undefined}
                className="sm:col-span-1"
              >
                <input
                  id={`${uid}-email`}
                  name="email"
                  type="email"
                  inputMode="email"
                  value={fields.email}
                  onChange={set("email")}
                  onBlur={blur("email")}
                  autoComplete="email"
                  maxLength={120}
                  placeholder="you@company.com"
                  aria-invalid={invalid("email")}
                  aria-describedby={
                    errors.email && touched.email ? `${uid}-email-error` : undefined
                  }
                  className={inputClass(invalid("email"))}
                />
              </Field>

              <Field
                id={`${uid}-message`}
                label="Message"
                error={touched.message ? errors.message : undefined}
                className="sm:col-span-2"
                trailing={
                  <span
                    className={`meta shrink-0 ${charCount > 2000 ? "text-signal" : ""}`}
                    aria-live="off"
                  >
                    {charCount}/2000
                  </span>
                }
              >
                <textarea
                  id={`${uid}-message`}
                  name="message"
                  value={fields.message}
                  onChange={set("message")}
                  onBlur={blur("message")}
                  rows={5}
                  maxLength={2000}
                  placeholder="What are you building, and where could I help?"
                  aria-invalid={invalid("message")}
                  aria-describedby={
                    errors.message && touched.message ? `${uid}-message-error` : undefined
                  }
                  className={`${inputClass(invalid("message"))} min-h-32 resize-y py-2.5 leading-relaxed`}
                />
              </Field>
            </div>

            <div className="border-t border-border px-5 py-4 sm:px-6">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="group/btn inline-flex min-h-11 items-center gap-2 rounded-lg bg-signal px-5 text-[13px] font-semibold text-signal-ink transition-all duration-200 hover:bg-signal/88 active:translate-y-px"
                >
                  Compose message
                  <ArrowUpRight
                    aria-hidden
                    className="size-4 transition-transform duration-200 group-hover/btn:translate-x-0.5"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setFields(EMPTY);
                    setErrors({});
                    setTouched({});
                    setStatus("idle");
                  }}
                  className="inline-flex min-h-11 items-center rounded-lg px-3.5 text-[13px] text-muted-foreground transition-colors duration-200 hover:text-foreground"
                >
                  Clear
                </button>
              </div>

              {/* Feedback region — one live region for the whole form */}
              <div
                role="status"
                aria-live="polite"
                className="mt-3 flex flex-col gap-2.5 font-mono text-[10.5px] leading-relaxed text-faint"
              >
                <p className="flex items-start gap-2">
                  {status === "ready" ? (
                    <ArrowUpRight aria-hidden className="mt-px size-3 shrink-0 text-signal" />
                  ) : (
                    <TriangleAlert aria-hidden className="mt-px size-3 shrink-0" />
                  )}
                  <span>
                    {status === "ready"
                      ? "Your mail client should open with the message pre-filled. If no mail app is configured on this device, use Gmail Web or copy the message below."
                      : "No email service is connected to this site, so nothing is sent from the browser and no data leaves your device. Submitting validates the form and opens your own mail client with the message pre-filled."}
                  </span>
                </p>

                {status === "ready" ? (
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={gmailHref}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex min-h-8 items-center gap-1.5 rounded-md border border-border-strong bg-surface-2 px-3 text-[11px] text-foreground transition-colors hover:border-signal/60 hover:text-signal"
                    >
                      Open in Gmail
                      <ArrowUpRight aria-hidden className="size-3" />
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        copyText(
                          "message",
                          `To: ${profile.email}\nSubject: ${composedSubject}\n\n${composedBody}`,
                        )
                      }
                      className="inline-flex min-h-8 items-center gap-1.5 rounded-md border border-border bg-surface-2 px-3 text-[11px] text-muted-foreground transition-colors hover:border-signal/60 hover:text-signal"
                    >
                      {copiedTarget === "message" ? (
                        <>
                          <Check aria-hidden className="size-3 text-signal" />
                          Copied message
                        </>
                      ) : (
                        <>
                          <Copy aria-hidden className="size-3" />
                          Copy message
                        </>
                      )}
                    </button>
                  </div>
                ) : null}
              </div>
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}

function inputClass(invalid: boolean) {
  return `mt-2 min-h-11 w-full rounded-lg border bg-surface-2 px-3.5 text-[13.5px] text-foreground transition-colors duration-200 outline-none placeholder:text-faint ${
    invalid
      ? "border-signal/70 focus:border-signal"
      : "border-border focus:border-signal/60 hover:border-border-strong"
  }`;
}

function Field({
  id,
  label,
  error,
  trailing,
  className = "",
  children,
}: {
  id: string;
  label: string;
  error?: string | undefined;
  trailing?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="meta">
          {label}
        </label>
        {trailing}
      </div>
      {children}
      {error ? (
        <p
          id={`${id}-error`}
          className="mt-1.5 flex items-start gap-1.5 text-[11.5px] leading-snug text-signal"
        >
          <TriangleAlert aria-hidden className="mt-px size-3 shrink-0" />
          {error}
        </p>
      ) : null}
    </div>
  );
}
