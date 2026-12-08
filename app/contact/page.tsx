"use client";

import { FormEvent, useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";
import { PROFILE_META } from "../../lib/gallery";

function ContactFormContent() {
  const searchParams = useSearchParams();
  const initialSubject = searchParams.get("subject");

  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  useEffect(() => {
    if (initialSubject) {
      setFormData((prev) => ({
        ...prev,
        message: `Hi Jikesh,\n\nI am contacting you regarding: ${initialSubject}.\n\n`,
      }));
    }
  }, [initialSubject]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setStatus("Sending...");
    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setStatus("Message sent successfully. I will get back to you soon.");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("Failed to send message. Please try again.");
      }
    } catch {
      setStatus("Error sending message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="surface-card rounded-3xl p-6 md:p-8">
      <h2 className="text-xl font-bold tracking-tight mb-6">Send a Message</h2>
      <form className="space-y-5" id="contact-form" onSubmit={handleSubmit}>
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-2"
          >
            Name
          </label>
          <input
            id="contact-name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Your name"
            className="w-full px-4 py-3 rounded-xl bg-[var(--background)] border border-[var(--border-strong)] text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-soft)]"
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-2"
          >
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="your@email.com"
            className="w-full px-4 py-3 rounded-xl bg-[var(--background)] border border-[var(--border-strong)] text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-soft)]"
          />
        </div>
        <div>
          <label
            htmlFor="contact-message"
            className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-2"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            placeholder="Tell me about your project or collaboration idea..."
            rows={5}
            className="w-full px-4 py-3 rounded-xl bg-[var(--background)] border border-[var(--border-strong)] text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-soft)] resize-none"
          />
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="neu-btn-accent w-full font-semibold py-3.5 px-6 rounded-full text-sm disabled:opacity-60"
        >
          {submitting ? "Sending..." : "Send Message"}
        </button>
      </form>
      {status && (
        <p
          id="form-status"
          role="status"
          className="mt-4 text-center text-sm text-[var(--text-secondary)]"
        >
          {status}
        </p>
      )}
    </div>
  );
}

export default function Contact() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--text-primary)] flex flex-col">
      <Navigation />

      <main className="flex-1">
        <section className="max-w-5xl mx-auto px-5 md:px-6 py-8 md:py-16">
          <div className="max-w-2xl mb-10 md:mb-12">
            <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[var(--accent)]">
              Contact
            </p>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight mt-2">
              Let&apos;s build something memorable.
            </h1>
            <p className="text-[15px] md:text-base text-[var(--text-secondary)] mt-3 leading-relaxed">
              Open to full-time roles, freelance full-stack projects, and visual
              media collaborations. Reach out directly or drop a note below.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Contact Info Column */}
            <div className="lg:col-span-5 space-y-5">
              <div className="surface-card rounded-3xl p-6 md:p-7 space-y-5">
                <div>
                  <p className="text-xs uppercase tracking-wider font-semibold text-[var(--text-muted)]">
                    Email
                  </p>
                  <a
                    href={`mailto:${PROFILE_META.email}`}
                    className="text-sm md:text-base font-medium text-[var(--accent)] hover:underline mt-1 block break-all"
                  >
                    {PROFILE_META.email}
                  </a>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider font-semibold text-[var(--text-muted)]">
                    Phone
                  </p>
                  <a
                    href="tel:+9779843674315"
                    className="text-sm md:text-base font-medium text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors mt-1 block"
                  >
                    +977 984 367 4315
                  </a>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider font-semibold text-[var(--text-muted)]">
                    Location
                  </p>
                  <p className="text-sm md:text-base text-[var(--text-secondary)] mt-1">
                    {PROFILE_META.location}
                  </p>
                </div>
              </div>

              <div className="surface-card rounded-3xl p-6 md:p-7 space-y-3">
                <h2 className="text-sm font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  Social Channels
                </h2>
                <a
                  href={PROFILE_META.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-[var(--surface-subtle)] hover:bg-[var(--border-strong)] transition-colors text-sm font-medium"
                >
                  <span>Instagram</span>
                  <span className="text-[var(--text-secondary)]">@{PROFILE_META.handle} ↗</span>
                </a>
                <a
                  href={PROFILE_META.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-[var(--surface-subtle)] hover:bg-[var(--border-strong)] transition-colors text-sm font-medium"
                >
                  <span>GitHub</span>
                  <span className="text-[var(--text-secondary)]">github.com/{PROFILE_META.handle} ↗</span>
                </a>
              </div>
            </div>

            {/* Form Column */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="surface-card rounded-3xl p-8 space-y-4">
                    <div className="h-6 w-40 rounded skeleton-shimmer" />
                    <div className="h-12 w-full rounded-xl skeleton-shimmer" />
                    <div className="h-12 w-full rounded-xl skeleton-shimmer" />
                    <div className="h-32 w-full rounded-xl skeleton-shimmer" />
                  </div>
                }
              >
                <ContactFormContent />
              </Suspense>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
