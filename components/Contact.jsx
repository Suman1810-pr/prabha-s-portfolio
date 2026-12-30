"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Linkedin, Send, CheckCircle2, ArrowUpRight, MessageSquare, AlertCircle } from "lucide-react";
import { site, socials, services } from "@/data/content";
import { RevealWords } from "./RevealText";
import Magnetic from "./Magnetic";
import ParticleDissolveButton from "./ParticleDissolveButton";
import SectionBackdrop from "./SectionBackdrop";
import { drawHairline, revealWhenVisible, isReducedMotion } from "@/lib/gsap";

export default function Contact() {
  const sectionRef = useRef(null);
  const [selectedService, setSelectedService] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    subject: "",
    message: "",
    website: "", // honeypot
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const handleServiceSelect = (event) => {
      const { service, title } = event.detail || {};
      if (!service) return;
      setSubmitted(false);
      setSelectedService(service);
      setFormData((prev) => ({
        ...prev,
        subject: `Inquiry: ${title || service}`,
      }));
    };
    window.addEventListener("prabha:select-service", handleServiceSelect);
    return () => window.removeEventListener("prabha:select-service", handleServiceSelect);
  }, []);

  const handleToggleService = (serviceLabel) => {
    const isSame = selectedService === serviceLabel;
    const next = isSame ? "" : serviceLabel;
    setSelectedService(next);
    setFormData((prev) => ({
      ...prev,
      subject: next ? `Inquiry: ${next}` : "",
    }));
  };

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || isReducedMotion()) return;
    const cleanups = [
      drawHairline(el, ".cnt-rule"),
      revealWhenVisible(el, ".cnt-word", { y: 26, opacity: 0.14 }, 0.045),
      revealWhenVisible(el, ".cnt-channel", { x: -18, opacity: 0.16 }, 0.06),
      revealWhenVisible(el, ".cnt-form-wrap", { y: 22, opacity: 0.16 }, 0.06),
    ];
    return () => cleanups.forEach((fn) => fn());
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedPhone = formData.phone.trim();
    const phoneDigits = trimmedPhone.replace(/\D/g, "");
    const trimmedSubject = formData.subject.trim();
    const trimmedMessage = formData.message.trim();

    if (trimmedName.length < 2) {
      setErrorMsg("Please enter your full name (at least 2 characters).");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (phoneDigits.length < 10 || phoneDigits.length > 15 || !/^[+\d\s().-]+$/.test(trimmedPhone)) {
      setErrorMsg("Please enter a valid mobile number (10–15 digits).");
      return;
    }
    if (formData.company.trim().length > 120) {
      setErrorMsg("Please keep the company name under 120 characters.");
      return;
    }
    if (!trimmedSubject) {
      setErrorMsg("Please enter a project subject or select a service.");
      return;
    }
    if (trimmedMessage.length < 10) {
      setErrorMsg("Please include at least 10 characters in your project brief.");
      return;
    }
    if (trimmedMessage.length > 5000) {
      setErrorMsg("Please keep your project brief under 5000 characters.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          phone: trimmedPhone,
          company: formData.company.trim(),
          subject: trimmedSubject,
          message: trimmedMessage,
          website: formData.website,
        }),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok || payload?.ok === false) {
        setErrorMsg(payload?.error || "Unable to submit right now. Please email or message directly.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setErrorMsg("Network error while sending message. Please try emailing directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappUrl = `https://wa.me/919265126436?text=${encodeURIComponent(
    selectedService
      ? `Hi Prabha, I explored your portfolio and would like to discuss a ${selectedService} project with you.`
      : "Hi Prabha, I explored your portfolio and would like to discuss a Web, App, CRM, LMS, or Social Media Marketing project with you.",
  )}`;

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative z-20 w-full bg-[#09080D] text-white py-14 sm:py-20 rounded-t-[32px] sm:rounded-t-[44px] border-t border-[#873EF9]/30 shadow-[0_-25px_60px_rgba(9,8,13,0.35)] overflow-hidden"
      style={{
        background: "radial-gradient(ellipse 90% 60% at 50% 0%, #160B2D 0%, #09080D 70%)",
      }}
    >
      <SectionBackdrop
        src="/images/backgrounds/contact-bg.jpg"
        variant="dark"
        imageClassName="opacity-60 object-bottom"
        scrimClassName="bg-gradient-to-b from-[#09080D]/85 via-[#09080D]/55 to-[#09080D]/75"
      />
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col items-start mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-full bg-[#A855F7] animate-pulse" />
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#EEE7F8] font-mono">06 / CONNECT &amp; HIRE</span>
          </div>

          <h2
            className="text-left tracking-tight leading-[1.06] max-w-4xl"
            style={{
              fontFamily: '"Fraunces", serif',
              fontWeight: 500,
              fontStyle: "italic",
              fontSize: "clamp(30px, 4.6vw, 56px)",
              color: "#FFFFFF",
              letterSpacing: "-0.025em",
            }}
          >
            <RevealWords text="Have a Project in Mind?" wordClassName="cnt-word" />{" "}
            <span className="text-[#A855F7]">
              <RevealWords text="Let's Build Something Great." wordClassName="cnt-word" />
            </span>
          </h2>
        </div>

        <div className="cnt-rule h-[1px] w-full bg-white/15 mb-10" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <Magnetic strength={0.18} className="w-full mb-6">
              <ParticleDissolveButton
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                ariaLabel="Chat on WhatsApp Directly"
                animateOnMount={false}
                className="w-full"
                buttonClassName="w-full py-3 px-5 rounded-full bg-gradient-to-r from-[#873EF9] to-[#A855F7] text-white flex items-center justify-between text-xs font-mono font-semibold uppercase tracking-wider shadow-[0_0_25px_rgba(135,62,249,0.35)] hover:scale-[1.02] transition-all cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <MessageSquare className="w-4 h-4 text-emerald-300" />
                  <span>Chat on WhatsApp Directly</span>
                </div>
                <ArrowUpRight className="w-4 h-4" />
              </ParticleDissolveButton>
            </Magnetic>

            <div className="divide-y divide-white/10 border-y border-white/10">
              <a href={`mailto:${site.email}`} className="cnt-channel flex items-center justify-between py-3.5 group">
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#A855F7]" />
                  <span className="text-xs sm:text-sm text-zinc-200 group-hover:text-[#A855F7] transition-colors font-mono">
                    {site.email}
                  </span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-[#A855F7]" />
              </a>

              <a href={`tel:${site.phone.replace(/\s+/g, "")}`} className="cnt-channel flex items-center justify-between py-3.5 group">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#A855F7]" />
                  <span className="text-xs sm:text-sm text-zinc-200 group-hover:text-[#A855F7] transition-colors font-mono">
                    {site.phone}
                  </span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-[#A855F7]" />
              </a>

              <div className="cnt-channel flex items-center justify-between py-3.5">
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-[#A855F7]" />
                  <span className="text-xs sm:text-sm text-zinc-200 font-mono">{site.location}</span>
                </div>
                <span className="text-[10px] text-emerald-400 font-mono">Remote &amp; Relocation</span>
              </div>

              {socials.linkedin && (
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cnt-channel flex items-center justify-between py-3.5 group"
                >
                  <div className="flex items-center gap-3">
                    <Linkedin className="w-4 h-4 text-[#A855F7]" />
                    <span className="text-xs sm:text-sm text-zinc-200 group-hover:text-[#A855F7] transition-colors font-mono">
                      linkedin.com/in/prabha-parmar
                    </span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-[#A855F7]" />
                </a>
              )}
            </div>
          </div>

          <div className="cnt-form-wrap lg:col-span-7">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-10 text-center flex flex-col items-center justify-center border-y border-white/10"
              >
                <div className="w-12 h-12 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mb-3">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-medium text-white mb-1" style={{ fontFamily: '"Fraunces", serif', fontStyle: "italic" }}>
                  Message Transmitted Successfully!
                </h4>
                <p className="text-xs text-zinc-400 max-w-md font-mono mb-4">
                  Thank you for reaching out. I will review your inquiry shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setSelectedService("");
                    setFormData({
                      name: "",
                      email: "",
                      phone: "",
                      company: "",
                      subject: "",
                      message: "",
                      website: "",
                    });
                  }}
                  className="text-xs text-[#A855F7] hover:text-white font-mono underline cursor-pointer"
                >
                  Send another inquiry
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {errorMsg && (
                  <div className="flex items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-950/40 px-4 py-2.5 text-xs font-mono text-rose-200">
                    <AlertCircle className="h-4 w-4 text-rose-400 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div>
                  <span className="block text-[10.5px] font-mono uppercase tracking-wider text-zinc-400 mb-2">
                    Select Service Interest
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {services.cards.map((item) => {
                      const active = selectedService === item.shortTitle;
                      return (
                        <button
                          key={item.shortTitle}
                          type="button"
                          onClick={() => handleToggleService(item.shortTitle)}
                          className={`px-3 py-1.5 rounded-full border text-[11px] font-mono transition-all cursor-pointer ${
                            active
                              ? "border-[#A855F7] bg-[#873EF9]/30 text-white font-semibold shadow-[0_0_16px_rgba(135,62,249,0.35)]"
                              : "border-white/15 bg-white/[0.03] text-zinc-300 hover:border-[#A855F7]/60 hover:text-white"
                          }`}
                        >
                          {item.shortTitle}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Honeypot: hidden from real users, catches automated submissions */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="relative">
                    <label htmlFor="contact-name" className="block text-[10.5px] font-mono uppercase tracking-wider text-zinc-400 mb-1">
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      minLength={2}
                      maxLength={100}
                      autoComplete="name"
                      placeholder="e.g. Robin Ahmed"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="peer w-full bg-transparent border-0 border-b border-white/20 px-0 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#A855F7] focus:outline-none font-mono rounded-none"
                    />
                    <span className="pointer-events-none absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#873EF9] to-[#A855F7] transition-transform duration-300 peer-focus:scale-x-100" />
                  </div>

                  <div className="relative">
                    <label htmlFor="contact-email" className="block text-[10.5px] font-mono uppercase tracking-wider text-zinc-400 mb-1">
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      maxLength={254}
                      autoComplete="email"
                      placeholder="e.g. robin@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="peer w-full bg-transparent border-0 border-b border-white/20 px-0 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#A855F7] focus:outline-none font-mono rounded-none"
                    />
                    <span className="pointer-events-none absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#873EF9] to-[#A855F7] transition-transform duration-300 peer-focus:scale-x-100" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="relative">
                    <label htmlFor="contact-phone" className="block text-[10.5px] font-mono uppercase tracking-wider text-zinc-400 mb-1">
                      Mobile Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      inputMode="tel"
                      required
                      autoComplete="tel"
                      placeholder="e.g. +91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="peer w-full bg-transparent border-0 border-b border-white/20 px-0 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#A855F7] focus:outline-none font-mono rounded-none"
                    />
                    <span className="pointer-events-none absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#873EF9] to-[#A855F7] transition-transform duration-300 peer-focus:scale-x-100" />
                  </div>

                  <div className="relative">
                    <label htmlFor="contact-company" className="block text-[10.5px] font-mono uppercase tracking-wider text-zinc-400 mb-1">
                      Company / Organization
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      maxLength={120}
                      autoComplete="organization"
                      placeholder="e.g. Acme Pvt. Ltd. (optional)"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="peer w-full bg-transparent border-0 border-b border-white/20 px-0 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#A855F7] focus:outline-none font-mono rounded-none"
                    />
                    <span className="pointer-events-none absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#873EF9] to-[#A855F7] transition-transform duration-300 peer-focus:scale-x-100" />
                  </div>
                </div>

                <div className="relative">
                  <label htmlFor="contact-subject" className="block text-[10.5px] font-mono uppercase tracking-wider text-zinc-400 mb-1">
                    Project Subject *
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    maxLength={140}
                    placeholder="e.g. Web Development, Mobile App, CRM/LMS, Social Media Marketing"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="peer w-full bg-transparent border-0 border-b border-white/20 px-0 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#A855F7] focus:outline-none font-mono rounded-none"
                  />
                  <span className="pointer-events-none absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#873EF9] to-[#A855F7] transition-transform duration-300 peer-focus:scale-x-100" />
                </div>

                <div className="relative">
                  <label htmlFor="contact-message" className="block text-[10.5px] font-mono uppercase tracking-wider text-zinc-400 mb-1">
                    Project Brief *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    minLength={10}
                    maxLength={5000}
                    rows={3}
                    placeholder="Tell me about your business goals, timeline, and required features..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="peer w-full bg-transparent border-0 border-b border-white/20 px-0 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#A855F7] focus:outline-none font-mono rounded-none resize-none"
                  />
                  <span className="pointer-events-none absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#873EF9] to-[#A855F7] transition-transform duration-300 peer-focus:scale-x-100" />
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-[10px] text-zinc-500 font-mono">Direct inquiry · Fast response</span>

                  <Magnetic strength={0.22}>
                    <ParticleDissolveButton
                      type="submit"
                      disabled={isSubmitting}
                      ariaLabel="Send Message"
                      animateOnMount={false}
                      buttonClassName="group relative inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-gradient-to-r from-[#873EF9] to-[#A855F7] text-white font-semibold text-xs tracking-wider uppercase hover:scale-105 active:scale-95 transition-all font-mono disabled:opacity-50 cursor-pointer shadow-[0_0_25px_rgba(135,62,249,0.4)]"
                    >
                      <span>{isSubmitting ? "Transmitting..." : "Send Message"}</span>
                      <Send className="w-3.5 h-3.5 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
                    </ParticleDissolveButton>
                  </Magnetic>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
