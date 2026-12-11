"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Linkedin, Github, Send, CheckCircle2, MapPin } from "lucide-react";

const CONTACT_EMAIL = "vishnuvarthan6074@gmail.com";
const MAX_NAME = 100;
const MAX_EMAIL = 254;
const MAX_MESSAGE = 2000;

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  // There is no backend: the form hands the message to the visitor's own email client.
  // Every value is URI-encoded, so user input can't inject extra mailto headers (cc/bcc).
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const name = formData.name.trim().slice(0, MAX_NAME);
    const email = formData.email.trim().slice(0, MAX_EMAIL);
    const message = formData.message.trim().slice(0, MAX_MESSAGE);
    if (!name || !email || !message) return;

    const subject = `Portfolio enquiry from ${name}`;
    const body = `${message}\n\n—\n${name}\n${email}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setSubmitted(true);
    // Keep the visitor's text in the form in case their email client didn't open.
    setTimeout(() => setSubmitted(false), 8000);
  };

  return (
    <section id="contact" className="py-16 sm:py-20 md:py-24 px-4 xs:px-6 md:px-12 bg-editorial-bg border-b border-editorial-border">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-16 border-b border-editorial-border pb-4 sm:pb-6">
          <div>
            <span className="text-[11px] xs:text-xs font-bold tracking-widest uppercase text-editorial-accent block mb-1.5 sm:mb-2">
              07 — REACH OUT
            </span>
            <h2 className="text-3xl xs:text-4xl sm:text-6xl md:text-7xl font-display font-bold uppercase tracking-tight text-editorial-text">
              LET'S CONNECT.
            </h2>
          </div>
          <p className="text-[11px] xs:text-xs font-mono tracking-widest text-editorial-muted uppercase mt-3 md:mt-0">
            OPEN FOR OPPORTUNITIES, DATA ANALYTICS & AI AUTOMATION
          </p>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start">
          {/* Left Direct Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-4 sm:space-y-6"
          >
            <p className="text-lg xs:text-xl md:text-2xl font-display font-medium text-editorial-text leading-relaxed">
              Have a Data Science project, Power BI dashboard requirement, or AI automation opportunity? Reach out directly.
            </p>

            <div className="space-y-3 sm:space-y-4 pt-1 sm:pt-2">
              {/* Email */}
              <a
                href="mailto:vishnuvarthan6074@gmail.com"
                className="flex items-center gap-3 sm:gap-4 p-3.5 sm:p-4 border border-editorial-border bg-editorial-card/50 hover:border-editorial-text transition-colors group shadow-sm min-h-[56px]"
              >
                <div className="w-10 h-10 bg-editorial-text text-editorial-bg flex items-center justify-center group-hover:bg-editorial-accent transition-colors shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="overflow-hidden min-w-0">
                  <span className="text-[9px] xs:text-[10px] font-mono text-editorial-muted uppercase tracking-wider block">
                    DIRECT EMAIL
                  </span>
                  <span className="text-xs xs:text-sm font-bold text-editorial-text group-hover:text-editorial-accent transition-colors truncate block">
                    vishnuvarthan6074@gmail.com
                  </span>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-center gap-3 sm:gap-4 p-3.5 sm:p-4 border border-editorial-border bg-editorial-card/50 shadow-sm min-h-[56px]">
                <div className="w-10 h-10 bg-editorial-text text-editorial-bg flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[9px] xs:text-[10px] font-mono text-editorial-muted uppercase tracking-wider block">
                    LOCATION
                  </span>
                  <span className="text-xs xs:text-sm font-bold text-editorial-text block">
                    Chennai, Tamil Nadu
                  </span>
                </div>
              </div>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com/in/vishnu-varthan-n-310840309"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 sm:gap-4 p-3.5 sm:p-4 border border-editorial-border bg-editorial-card/50 hover:border-editorial-text transition-colors group shadow-sm min-h-[56px]"
              >
                <div className="w-10 h-10 bg-editorial-text text-editorial-bg flex items-center justify-center group-hover:bg-editorial-accent transition-colors shrink-0">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div className="overflow-hidden min-w-0">
                  <span className="text-[9px] xs:text-[10px] font-mono text-editorial-muted uppercase tracking-wider block">
                    LINKEDIN PROFILE
                  </span>
                  <span className="text-xs xs:text-sm font-bold text-editorial-text group-hover:text-editorial-accent transition-colors truncate block">
                    linkedin.com/in/vishnu-varthan-n-310840309
                  </span>
                </div>
              </a>

              {/* GitHub */}
              <a
                href="https://github.com/Vishnu-gittt"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 sm:gap-4 p-3.5 sm:p-4 border border-editorial-border bg-editorial-card/50 hover:border-editorial-text transition-colors group shadow-sm min-h-[56px]"
              >
                <div className="w-10 h-10 bg-editorial-text text-editorial-bg flex items-center justify-center group-hover:bg-editorial-accent transition-colors shrink-0">
                  <Github className="w-5 h-5" />
                </div>
                <div className="overflow-hidden min-w-0">
                  <span className="text-[9px] xs:text-[10px] font-mono text-editorial-muted uppercase tracking-wider block">
                    GITHUB PROFILE
                  </span>
                  <span className="text-xs xs:text-sm font-bold text-editorial-text group-hover:text-editorial-accent transition-colors truncate block">
                    github.com/Vishnu-gittt
                  </span>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Right Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-7 p-5 xs:p-6 sm:p-8 md:p-10 border border-editorial-border bg-editorial-card/40 relative shadow-sm"
          >
            <h3 className="text-[11px] xs:text-xs font-mono font-bold tracking-widest uppercase text-editorial-accent mb-4 sm:mb-6">
              SEND A DIRECT MESSAGE
            </h3>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-6 sm:p-8 border border-editorial-accent bg-editorial-bg text-center space-y-3"
              >
                <CheckCircle2 className="w-10 h-10 sm:w-12 sm:h-12 text-editorial-accent mx-auto" />
                <h4 className="text-xl sm:text-2xl font-display font-bold uppercase text-editorial-text">
                  ALMOST THERE
                </h4>
                <p className="text-xs sm:text-sm text-editorial-muted">
                  Your email app should now open with the message ready — just press send.
                  If it didn&apos;t open, email{" "}
                  <a href={`mailto:${CONTACT_EMAIL}`} className="underline hover:text-editorial-text">
                    {CONTACT_EMAIL}
                  </a>{" "}
                  directly.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div className="space-y-1.5 sm:space-y-2">
                    <label htmlFor="contact-name" className="text-[11px] xs:text-xs font-mono font-bold uppercase tracking-wider text-editorial-text block">
                      YOUR NAME *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      maxLength={MAX_NAME}
                      required
                      placeholder="e.g. Alex Morgan"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full p-3.5 sm:p-4 bg-editorial-bg border border-editorial-border text-editorial-text placeholder:text-editorial-muted/60 focus:outline-none focus:border-editorial-text text-base sm:text-sm font-sans min-h-[48px]"
                    />
                  </div>

                  <div className="space-y-1.5 sm:space-y-2">
                    <label htmlFor="contact-email" className="text-[11px] xs:text-xs font-mono font-bold uppercase tracking-wider text-editorial-text block">
                      YOUR EMAIL *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      maxLength={MAX_EMAIL}
                      required
                      placeholder="alex@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full p-3.5 sm:p-4 bg-editorial-bg border border-editorial-border text-editorial-text placeholder:text-editorial-muted/60 focus:outline-none focus:border-editorial-text text-base sm:text-sm font-sans min-h-[48px]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5 sm:space-y-2">
                  <label htmlFor="contact-message" className="text-[11px] xs:text-xs font-mono font-bold uppercase tracking-wider text-editorial-text block">
                    PROJECT INQUIRY / MESSAGE *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    maxLength={MAX_MESSAGE}
                    required
                    rows={4}
                    placeholder="Tell me about your project, Power BI requirement, AI automation or message..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full p-3.5 sm:p-4 bg-editorial-bg border border-editorial-border text-editorial-text placeholder:text-editorial-muted/60 focus:outline-none focus:border-editorial-text text-base sm:text-sm font-sans resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-3 bg-editorial-text text-editorial-bg hover:bg-editorial-accent active:bg-editorial-accent py-4 text-xs font-bold tracking-widest uppercase transition-colors group shadow-md min-h-[48px]"
                >
                  <span>SEND MESSAGE</span>
                  <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
