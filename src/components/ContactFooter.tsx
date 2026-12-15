import * as React from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";
import { COPY } from "@/data/i18n";
import { cn } from "@/lib/utils";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactFooter() {
  const { language, pick } = useLanguage();
  const dict = COPY[language];
  const contact = dict.contact;
  const meta = dict.meta;
  const navLinks = dict.nav.links;
  const footer = dict.footer;

  const [copied, setCopied] = React.useState(false);
  const [draftCopied, setDraftCopied] = React.useState(false);
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [errors, setErrors] = React.useState<FormErrors>({});
  const [draftOpened, setDraftOpened] = React.useState(false);

  const handleCopyDraft = React.useCallback(async () => {
    const formatted = `To: ${meta.email}\n${pick({ en: "Name", id: "Nama" })}: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setDraftCopied(true);
      window.setTimeout(() => setDraftCopied(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  }, [email, message, meta.email, name, pick]);

  const handleCopyEmail = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(meta.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${meta.email}`;
    }
  }, [meta.email]);

  const validate = React.useCallback((): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!name.trim()) {
      nextErrors.name = pick({
        en: "Please enter your name.",
        id: "Silakan masukkan nama Anda.",
      });
    }
    if (!email.trim() || !EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = pick({
        en: "Please enter a valid email address.",
        id: "Silakan masukkan alamat email yang valid.",
      });
    }
    if (message.trim().length < 10) {
      nextErrors.message = pick({
        en: "Please write at least 10 characters about your project or question.",
        id: "Silakan tulis minimal 10 karakter mengenai proyek atau pertanyaan Anda.",
      });
    }
    return nextErrors;
  }, [email, message, name, pick]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setDraftOpened(false);
      return;
    }

    const subject = encodeURIComponent(
      pick({
        en: `Project inquiry from ${name.trim()}`,
        id: `Diskusi proyek dari ${name.trim()}`,
      })
    );
    const body = encodeURIComponent(
      `${pick({ en: "Name", id: "Nama" })}: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );

    window.location.href = `mailto:${meta.email}?subject=${subject}&body=${body}`;
    setDraftOpened(true);
  };

  return (
    <footer
      id="contact"
      data-slot="contact-footer"
      className="dark-section bg-[#141413] text-[#FAF9F6]"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 pt-20 pb-12 md:pt-28 md:pb-16">
        {/* Split Layout: Editorial CTA + Direct Channels / Local Mailto Draft Form */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-6">
            <div className="flex flex-col gap-4">
              <span className="font-mono text-xs tracking-widest uppercase text-muted-foreground">
                {contact.eyebrow}
              </span>
              <h2 className="font-serif text-4xl leading-[1.06] font-normal tracking-tight text-[#FAF9F6] sm:text-5xl">
                {contact.headline}
              </h2>
              <p className="max-w-lg text-base leading-relaxed text-muted-foreground">
                {contact.description}
              </p>
            </div>

            <div className="flex flex-col gap-6 border-t border-border pt-6">
              {/* Direct Email + 1-click Copy */}
              <div className="flex flex-col gap-2.5">
                <span className="font-mono text-xs tracking-wider uppercase text-muted-foreground">
                  {contact.emailLabel}
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${meta.email}`}
                    className="inline-flex min-h-11 items-center font-serif text-2xl tracking-tight text-[#FAF9F6] underline-offset-4 hover:underline sm:text-3xl"
                  >
                    {meta.email}
                  </a>
                  {copied ? (
                    <Badge
                      variant="secondary"
                      className="gap-1.5 border border-border bg-secondary text-secondary-foreground"
                    >
                      <Check className="size-3.5" aria-hidden="true" />
                      <span>{contact.copiedEmail}</span>
                    </Badge>
                  ) : null}
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    onClick={handleCopyEmail}
                    className="min-h-11 rounded-full border-border bg-card text-[#FAF9F6] hover:bg-accent hover:text-[#FAF9F6]"
                  >
                    {copied ? (
                      <Check className="size-4" aria-hidden="true" />
                    ) : (
                      <Copy className="size-4" aria-hidden="true" />
                    )}
                    <span>
                      {copied ? contact.copiedEmail : contact.copyEmail}
                    </span>
                  </Button>

                  <Button
                    asChild
                    size="lg"
                    className="min-h-11 rounded-full bg-[#FAF9F6] text-[#141413] hover:bg-[#FAF9F6]/90"
                  >
                    <a href={`mailto:${meta.email}`}>
                      <Mail className="size-4" aria-hidden="true" />
                      <span>{contact.sendEmail}</span>
                    </a>
                  </Button>
                </div>
              </div>

              {/* GitHub Channel */}
              <div className="flex flex-col gap-2 border-t border-border pt-5">
                <span className="font-mono text-xs tracking-wider uppercase text-muted-foreground">
                  {contact.githubLabel}
                </span>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-sm text-[#FAF9F6]">
                    {meta.githubHandle}
                  </span>
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="min-h-11 rounded-full border-border bg-transparent text-[#FAF9F6] hover:bg-accent hover:text-[#FAF9F6]"
                  >
                    <a
                      href={meta.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>{contact.openGithub}</span>
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Mailto Draft Form */}
          <div className="lg:col-span-6">
            <form
              data-slot="contact-form"
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-6 sm:p-8"
            >
              <div className="flex flex-col gap-1">
                <h3 className="font-serif text-2xl font-normal text-[#FAF9F6]">
                  {pick({
                    en: "Compose an email draft",
                    id: "Susun draf email",
                  })}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {pick({
                    en: "Validates your note locally and opens a prefilled draft in your email app.",
                    id: "Memvalidasi catatan Anda secara lokal lalu membuka draf siap kirim di aplikasi email Anda.",
                  })}
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-name"
                  className="font-mono text-xs tracking-wider uppercase text-muted-foreground"
                >
                  {pick({ en: "Name", id: "Nama" })}
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) {
                      setErrors((prev) => ({ ...prev, name: undefined }));
                    }
                  }}
                  placeholder={pick({ en: "Your name", id: "Nama Anda" })}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={
                    errors.name ? "contact-name-error" : undefined
                  }
                  className={cn(
                    "min-h-11 w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-[#FAF9F6] placeholder:text-muted-foreground focus-visible:border-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
                    errors.name && "border-destructive"
                  )}
                />
                {errors.name ? (
                  <p
                    id="contact-name-error"
                    className="text-xs text-destructive"
                    role="alert"
                  >
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-email"
                  className="font-mono text-xs tracking-wider uppercase text-muted-foreground"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) {
                      setErrors((prev) => ({ ...prev, email: undefined }));
                    }
                  }}
                  placeholder="name@company.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? "contact-email-error" : undefined
                  }
                  className={cn(
                    "min-h-11 w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-[#FAF9F6] placeholder:text-muted-foreground focus-visible:border-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
                    errors.email && "border-destructive"
                  )}
                />
                {errors.email ? (
                  <p
                    id="contact-email-error"
                    className="text-xs text-destructive"
                    role="alert"
                  >
                    {errors.email}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-message"
                  className="font-mono text-xs tracking-wider uppercase text-muted-foreground"
                >
                  {pick({ en: "Message", id: "Pesan" })}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) {
                      setErrors((prev) => ({ ...prev, message: undefined }));
                    }
                  }}
                  placeholder={pick({
                    en: "Describe your operational workflow, platform, or technical bottleneck...",
                    id: "Jelaskan alur kerja operasional, platform, atau kendala teknis yang ingin dibangun...",
                  })}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? "contact-message-error" : undefined
                  }
                  className={cn(
                    "min-h-[120px] w-full resize-y rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-[#FAF9F6] placeholder:text-muted-foreground focus-visible:border-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
                    errors.message && "border-destructive"
                  )}
                />
                {errors.message ? (
                  <p
                    id="contact-message-error"
                    className="text-xs text-destructive"
                    role="alert"
                  >
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-col gap-3 pt-1">
                <Button
                  type="submit"
                  size="lg"
                  className="min-h-11 w-full rounded-full bg-[#FAF9F6] text-[#141413] hover:bg-[#FAF9F6]/90"
                >
                  <Mail className="size-4" aria-hidden="true" />
                  <span>
                    {pick({
                      en: "Open Email Draft",
                      id: "Buka Draf Email",
                    })}
                  </span>
                </Button>

                {draftOpened ? (
                  <div
                    role="status"
                    className="flex flex-col gap-3 rounded-lg border border-border bg-secondary/70 px-4 py-3 text-xs leading-relaxed text-[#FAF9F6]"
                  >
                    <p>
                      {pick({
                        en: `Email draft opened for ${meta.email}. Nothing is sent or stored by a server on this page. Please press send inside your email client.`,
                        id: `Draf email dibuka untuk ${meta.email}. Halaman ini tidak mengirim atau menyimpan data di server. Silakan tekan kirim di aplikasi email Anda.`,
                      })}
                    </p>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={handleCopyDraft}
                      className="min-h-11 w-fit rounded-full border-border bg-card px-4 text-xs text-[#FAF9F6] hover:bg-accent hover:text-[#FAF9F6]"
                    >
                      {draftCopied ? (
                        <Check className="size-3.5" aria-hidden="true" />
                      ) : (
                        <Copy className="size-3.5" aria-hidden="true" />
                      )}
                      <span>
                        {draftCopied
                          ? pick({ en: "Draft copied", id: "Draf tersalin" })
                          : pick({
                              en: "Copy formatted message",
                              id: "Salin pesan jika aplikasi email tidak terbuka",
                            })}
                      </span>
                    </Button>
                  </div>
                ) : null}
              </div>
            </form>
          </div>
        </div>

        {/* Bottom 3-Column Footer */}
        <div className="grid grid-cols-1 gap-8 border-t border-border pt-10 text-sm sm:grid-cols-3">
          {/* Col 1: Quick Section Links */}
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs tracking-wider uppercase text-muted-foreground">
              {pick({ en: "Sections", id: "Bagian" })}
            </span>
            <nav
              aria-label={pick({
                en: "Footer navigation",
                id: "Navigasi footer",
              })}
              className="flex flex-wrap gap-x-5 gap-y-1"
            >
              <a
                href="#works"
                className="inline-flex min-h-11 items-center text-muted-foreground transition-colors hover:text-[#FAF9F6]"
              >
                {navLinks.work}
              </a>
              <a
                href="#anatomy"
                className="inline-flex min-h-11 items-center text-muted-foreground transition-colors hover:text-[#FAF9F6]"
              >
                {navLinks.anatomy}
              </a>
              <a
                href="#capabilities"
                className="inline-flex min-h-11 items-center text-muted-foreground transition-colors hover:text-[#FAF9F6]"
              >
                {navLinks.capabilities}
              </a>
              <a
                href="#beyond"
                className="inline-flex min-h-11 items-center text-muted-foreground transition-colors hover:text-[#FAF9F6]"
              >
                {navLinks.beyond}
              </a>
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  const prefersReduced = window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                  ).matches;
                  window.scrollTo({
                    top: 0,
                    behavior: prefersReduced ? "auto" : "smooth",
                  });
                }}
                className="inline-flex min-h-11 items-center text-[#FAF9F6] underline-offset-4 hover:underline"
              >
                {footer.backToTop}
              </a>
            </nav>
          </div>

          {/* Col 2: Tech Stack Note */}
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs tracking-wider uppercase text-muted-foreground">
              {pick({ en: "Architecture", id: "Arsitektur" })}
            </span>
            <p className="leading-relaxed text-muted-foreground">
              {footer.builtWith}
            </p>
          </div>

          {/* Col 3: Copyright & Direct Links */}
          <div className="flex flex-col gap-3 sm:items-end sm:text-right">
            <span className="font-mono text-xs tracking-wider uppercase text-muted-foreground">
              {meta.brand} · {meta.region}
            </span>
            <p className="text-[#FAF9F6]">© {footer.copyright}</p>
            <div className="flex flex-wrap gap-4 text-xs text-muted-foreground sm:justify-end">
              <a
                href={`mailto:${meta.email}`}
                className="inline-flex min-h-11 items-center transition-colors hover:text-[#FAF9F6]"
              >
                {meta.email}
              </a>
              <a
                href={meta.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center transition-colors hover:text-[#FAF9F6]"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
