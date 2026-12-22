"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy, Mail, Send } from "lucide-react";
import {
  CONTACT_CHANNELS,
  ENGAGEMENT_TRACKS,
  PROFILE,
} from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

type FormStatus = "idle" | "submitting" | "success" | "error";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState(ENGAGEMENT_TRACKS[0].title);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      // Fallback for restricted clipboard contexts
      const input = document.createElement("textarea");
      input.value = PROFILE.email;
      input.setAttribute("readonly", "");
      input.style.position = "absolute";
      input.style.left = "-9999px";
      document.body.appendChild(input);
      input.select();
      try {
        document.execCommand("copy");
        setCopied(true);
        setTimeout(() => setCopied(false), 2600);
      } finally {
        document.body.removeChild(input);
      }
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setFeedback(
          data.error ??
            "Não foi possível enviar sua mensagem agora. Use o botão de e-mail direto abaixo."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ??
          "Mensagem registrada com sucesso. Obrigado pelo contato."
      );
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback(
        "Falha de conexão ao enviar o formulário. Você pode abrir seu cliente de e-mail diretamente."
      );
    }
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(
    `Olá Anderson,\n\n${message || "Gostaria de conversar sobre uma possível colaboração."}\n\n${name}`
  )}`;

  return (
    <section id="contato" className="py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <SectionHeader
          number="06"
          eyebrow="Contato"
          title="Canais diretos e conversas objetivas"
          description="Aberto a frentes de consultoria técnica, projetos de dados/engenharia, docência, palestras e parcerias comunitárias sem fins lucrativos."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column: engagement tracks + copy email + social links */}
          <div className="lg:col-span-5 space-y-6">
            {/* Primary email copy block */}
            <div className="bg-surface border border-hairline p-6">
              <p className="tabular-nums-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-muted mb-2.5 flex items-center gap-2">
                <Mail className="h-3.5 w-3.5" strokeWidth={1.6} />
                <span>E-mail principal</span>
              </p>
              <p className="tabular-nums-mono text-[15px] sm:text-[16px] text-ink font-medium break-all mb-4">
                {PROFILE.email}
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-live="polite"
                  className={`inline-flex items-center gap-2 px-4 py-2 text-[12.5px] font-medium border transition-colors cursor-pointer rounded-[2px] ${
                    copied
                      ? "border-edu bg-edu text-surface"
                      : "border-ink bg-ink text-surface hover:bg-eng hover:border-eng"
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" strokeWidth={2} />
                      <span>E-mail copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" strokeWidth={1.6} />
                      <span>Copiar e-mail</span>
                    </>
                  )}
                </button>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-[12.5px] font-medium border border-hairline bg-paper text-ink hover:border-ink transition-colors rounded-[2px]"
                >
                  <span>Abrir aplicativo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                </a>
              </div>
            </div>

            {/* External channels */}
            <div className="bg-surface border border-hairline divide-y divide-hairline">
              {CONTACT_CHANNELS.map((channel) => (
                <a
                  key={channel.id}
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 px-5 py-4 hover:bg-subtle/60 transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-[14px] font-medium text-ink group-hover:text-eng transition-colors">
                      {channel.label}
                    </p>
                    <p className="tabular-nums-mono text-[11px] text-ink-muted truncate">
                      {channel.value}
                    </p>
                    <p className="text-[12px] text-ink-secondary mt-0.5">
                      {channel.description}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 text-ink-muted group-hover:text-ink shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.6}
                  />
                </a>
              ))}
            </div>

            {/* Engagement tracks */}
            <div className="pt-2">
              <p className="tabular-nums-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-muted mb-3">
                Frentes de conversa
              </p>
              <ul className="space-y-3">
                {ENGAGEMENT_TRACKS.map((track) => (
                  <li
                    key={track.id}
                    className="border-l-2 border-hairline-strong pl-3.5"
                  >
                    <p className="text-[13.5px] font-medium text-ink">
                      {track.title}
                    </p>
                    <p className="text-[12.5px] text-ink-secondary leading-relaxed">
                      {track.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right column: validated message form */}
          <div className="lg:col-span-7 bg-surface border border-hairline p-6 sm:p-8">
            <div className="border-b border-hairline pb-4 mb-6">
              <h3 className="font-editorial text-[24px] font-medium text-ink">
                Enviar mensagem
              </h3>
              <p className="text-[13.5px] text-ink-secondary mt-1">
                Descreva brevemente o contexto, o desafio ou a proposta de
                colaboração. Não envie dados sensíveis ou sigilosos por aqui.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block tabular-nums-mono text-[10.5px] uppercase tracking-[0.1em] text-ink-secondary mb-2"
                  >
                    Nome *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    minLength={2}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Seu nome"
                    autoComplete="name"
                    className="w-full px-3.5 py-2.5 text-[14px] bg-paper border border-hairline-strong text-ink placeholder:text-ink-muted/70 focus:border-ink focus:bg-surface transition-colors rounded-[2px]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block tabular-nums-mono text-[10.5px] uppercase tracking-[0.1em] text-ink-secondary mb-2"
                  >
                    E-mail *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="voce@organizacao.com.br"
                    autoComplete="email"
                    className="w-full px-3.5 py-2.5 text-[14px] bg-paper border border-hairline-strong text-ink placeholder:text-ink-muted/70 focus:border-ink focus:bg-surface transition-colors rounded-[2px]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block tabular-nums-mono text-[10.5px] uppercase tracking-[0.1em] text-ink-secondary mb-2"
                >
                  Assunto
                </label>
                <select
                  id="contact-subject"
                  name="subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-[14px] bg-paper border border-hairline-strong text-ink focus:border-ink focus:bg-surface transition-colors rounded-[2px]"
                >
                  {ENGAGEMENT_TRACKS.map((track) => (
                    <option key={track.id} value={track.title}>
                      {track.title}
                    </option>
                  ))}
                  <option value="Outro assunto">Outro assunto</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block tabular-nums-mono text-[10.5px] uppercase tracking-[0.1em] text-ink-secondary mb-2"
                >
                  Mensagem *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  minLength={12}
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Contexto resumido, objetivo, prazo ou tema de interesse..."
                  className="w-full px-3.5 py-2.5 text-[14px] bg-paper border border-hairline-strong text-ink placeholder:text-ink-muted/70 focus:border-ink focus:bg-surface transition-colors rounded-[2px] resize-y"
                />
              </div>

              {status !== "idle" && feedback && (
                <div
                  role={status === "error" ? "alert" : "status"}
                  aria-live="polite"
                  className={`p-4 border text-[13.5px] leading-relaxed ${
                    status === "success"
                      ? "border-edu/40 bg-edu-soft text-edu"
                      : status === "error"
                      ? "border-data/40 bg-data-soft text-data"
                      : "border-hairline bg-subtle text-ink-secondary"
                  }`}
                >
                  <p>{feedback}</p>
                  {status === "error" && (
                    <a
                      href={mailtoHref}
                      className="inline-block mt-2 underline underline-offset-4 font-medium"
                    >
                      Enviar via aplicativo de e-mail
                    </a>
                  )}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex items-center gap-2 bg-ink text-surface px-6 py-3 text-[13.5px] font-medium hover:bg-eng disabled:opacity-60 transition-colors cursor-pointer rounded-[2px]"
                >
                  <Send className="h-3.5 w-3.5" strokeWidth={1.6} />
                  <span>
                    {status === "submitting"
                      ? "Enviando..."
                      : "Enviar mensagem"}
                  </span>
                </button>
                <a
                  href={mailtoHref}
                  className="text-[12.5px] text-ink-secondary hover:text-ink underline underline-offset-4"
                >
                  Prefere enviar por e-mail direto?
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
