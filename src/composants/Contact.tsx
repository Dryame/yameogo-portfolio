/* Section Contact */

import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { PROFILE } from '../donnees/portfolio';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const SUBJECT_OPTIONS = [
  { id: 'Collaboration sur un projet', label: 'Collaboration sur un projet' },
  { id: 'Question', label: 'Question' },
];

const MAX_MESSAGE_LENGTH = 1000;

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(SUBJECT_OPTIONS[0].id);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [statusMessage, setStatusMessage] = useState('');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (field: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setSubject(SUBJECT_OPTIONS[0].id);
    setMessage('');
    setErrors({});
    setStatusMessage('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    const nextErrors: FormErrors = {};
    if (!trimmedName) {
      nextErrors.name = 'Indiquez votre nom complet.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Indiquez une adresse e-mail valide.';
    }
    if (trimmedMessage.length < 10) {
      nextErrors.message = 'Écrivez au moins 10 caractères.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatusMessage('');
      return;
    }

    const encodedSubject = encodeURIComponent(`${subject} - ${trimmedName}`);
    const encodedBody = encodeURIComponent(
      `${trimmedMessage}\n\n${trimmedName} (${trimmedEmail})`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${encodedSubject}&body=${encodedBody}`;
    setStatusMessage(
      'Votre application e-mail s’ouvre : envoyez le message pour finaliser.'
    );
  };

  return (
    <section id="contact" className="contact-section py-14 sm:py-18">
      <svg
        aria-hidden="true"
        viewBox="0 0 360 520"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none hidden lg:block absolute right-0 top-0 h-full w-48 opacity-95"
      >
        <polygon points="150,0 360,0 360,520 40,520" fill="#FF6A00" opacity="0.22" />
        <polygon points="210,80 360,0 360,440 120,520" fill="#FF6A00" opacity="0.9" />
      </svg>

      <div className="relative z-10 max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-[0.88fr_1.12fr] gap-8 lg:gap-12 items-start">
        <aside className="flex flex-col gap-5 text-white">
          <h2 className="font-display font-bold text-[clamp(1.85rem,3.4vw,2.55rem)] tracking-[-0.02em] text-white m-0">
            Me contacter
          </h2>

          <div className="space-y-3">
            <div className="contact-aside-row px-4 py-3 flex items-center justify-between gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-3 text-white no-underline group min-w-0"
              >
                <span className="w-9 h-9 rounded-lg bg-[#FF6A00]/14 border border-[#FF6A00]/35 text-[#FF6A00] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <small className="block text-xs font-bold text-[#A1A1AA]">
                    E-mail
                  </small>
                  <span className="block text-sm font-bold text-white truncate group-hover:text-[#FF6A00] transition-colors">
                    {PROFILE.email}
                  </span>
                </div>
              </a>

              <button
                type="button"
                onClick={() => handleCopy('email', PROFILE.email)}
                aria-label="Copier l'adresse e-mail"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1F222C] border border-white/10 hover:bg-[#FF6A00] hover:border-[#FF6A00] hover:text-[#0D0E12] text-white text-xs font-bold transition-colors cursor-pointer shrink-0"
              >
                {copiedField === 'email' ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copié</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copier</span>
                  </>
                )}
              </button>
            </div>

            <div className="contact-aside-row px-4 py-3 flex items-center justify-between gap-3">
              <a
                href={PROFILE.phoneHref}
                className="flex items-center gap-3 text-white no-underline group min-w-0"
              >
                <span className="w-9 h-9 rounded-lg bg-[#FF6A00]/14 border border-[#FF6A00]/35 text-[#FF6A00] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <small className="block text-xs font-bold text-[#A1A1AA]">
                    Téléphone
                  </small>
                  <span className="block text-sm font-bold text-white tabular-nums group-hover:text-[#FF6A00] transition-colors">
                    {PROFILE.phone}
                  </span>
                </div>
              </a>

              <button
                type="button"
                onClick={() => handleCopy('phone', PROFILE.phone)}
                aria-label="Copier le numéro de téléphone"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1F222C] border border-white/10 hover:bg-[#FF6A00] hover:border-[#FF6A00] hover:text-[#0D0E12] text-white text-xs font-bold transition-colors cursor-pointer shrink-0"
              >
                {copiedField === 'phone' ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copié</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copier</span>
                  </>
                )}
              </button>
            </div>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-aside-row px-4 py-3 flex items-center justify-between gap-3 text-white no-underline group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-9 h-9 rounded-lg bg-[#FF6A00]/14 border border-[#FF6A00]/35 text-[#FF6A00] flex items-center justify-center shrink-0">
                  <Github className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <small className="block text-xs font-bold text-[#A1A1AA]">
                    GitHub
                  </small>
                  <span className="block text-sm font-bold text-white truncate group-hover:text-[#FF6A00] transition-colors">
                    {PROFILE.githubLabel}
                  </span>
                </div>
              </div>

              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#1F222C] border border-white/10 text-[#CBD5E1] group-hover:bg-[#FF6A00] group-hover:border-[#FF6A00] group-hover:text-[#0D0E12] transition-colors shrink-0">
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </a>

            <div className="contact-aside-row px-4 py-3 flex items-center gap-3 text-white">
              <span className="w-9 h-9 rounded-lg bg-[#FF6A00]/14 border border-[#FF6A00]/35 text-[#FF6A00] flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" aria-hidden="true" />
              </span>
              <div>
                <small className="block text-xs font-bold text-[#A1A1AA]">
                  Localisation
                </small>
                <span className="block text-sm font-bold text-white">
                  {PROFILE.location}
                </span>
              </div>
            </div>
          </div>
        </aside>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="contact-form-panel flex flex-col gap-5 p-5 sm:p-7"
        >
          <div>
            <span className="block text-xs font-bold text-[#A1A1AA] mb-2">
              Objet du message
            </span>
            <div
              role="radiogroup"
              aria-label="Objet du message"
              className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
            >
              {SUBJECT_OPTIONS.map((opt) => {
                const isSelected = subject === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setSubject(opt.id)}
                    className={`px-3.5 py-2.5 rounded-lg text-sm font-bold cursor-pointer transition-colors border ${
                      isSelected
                        ? 'bg-[#FF6A00] border-[#FF6A00] text-[#0D0E12]'
                        : 'bg-[#1F222C] border-white/10 text-white hover:border-[#FF6A00]/60'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="grid gap-1.5 text-sm font-bold text-white">
              <span>Nom complet</span>
              <input
                id="f-name"
                type="text"
                placeholder="Ex : Moussa Traoré"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={`contact-field-input px-3.5 py-2.5 text-sm sm:text-base font-normal ${
                  errors.name ? '!border-[#EF4444]' : ''
                }`}
              />
              {errors.name && (
                <span className="text-xs font-bold text-[#FCA5A5]">
                  {errors.name}
                </span>
              )}
            </label>

            <label className="grid gap-1.5 text-sm font-bold text-white">
              <span>Adresse e-mail</span>
              <input
                id="f-mail"
                type="email"
                placeholder="votre@email.com"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`contact-field-input px-3.5 py-2.5 text-sm sm:text-base font-normal ${
                  errors.email ? '!border-[#EF4444]' : ''
                }`}
              />
              {errors.email && (
                <span className="text-xs font-bold text-[#FCA5A5]">
                  {errors.email}
                </span>
              )}
            </label>
          </div>

          <label className="grid gap-1.5 text-sm font-bold text-white">
            <div className="flex items-center justify-between gap-2">
              <span>Message *</span>
              <span className="text-xs font-medium text-[#A1A1AA] tabular-nums">
                {message.length} / {MAX_MESSAGE_LENGTH}
              </span>
            </div>
            <textarea
              id="f-msg"
              maxLength={MAX_MESSAGE_LENGTH}
              placeholder="Écrivez votre message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className={`contact-field-textarea min-h-[120px] px-3.5 py-2.5 text-sm sm:text-base font-normal resize-y ${
                errors.message ? '!border-[#EF4444]' : ''
              }`}
            />
            {errors.message && (
              <span className="text-xs font-bold text-[#FCA5A5]">
                {errors.message}
              </span>
            )}
          </label>

          <div className="pt-1 flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-lg bg-[#FF6A00] text-[#0D0E12] font-bold text-sm sm:text-base cursor-pointer hover:bg-[#FF8533] transition-colors whitespace-nowrap shrink-0"
            >
              Envoyer le message
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="px-5 py-2.5 rounded-lg bg-transparent border border-white/20 text-white font-bold text-sm sm:text-base cursor-pointer hover:border-[#FF6A00] hover:text-[#FF6A00] transition-colors whitespace-nowrap shrink-0"
            >
              Réinitialiser
            </button>

            {statusMessage && (
              <p role="status" className="m-0 font-bold text-sm text-[#FF6A00]">
                {statusMessage}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
