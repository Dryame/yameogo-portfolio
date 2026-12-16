/**
 * ============================================================================
 * SECTION CONTACT
 * Pleine largeur sur fond noir profond : colonne Messagerie (coordonnées
 * directes) à gauche et formulaire structuré à droite.
 * ============================================================================
 */

import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  HelpCircle,
  Mail,
  MapPin,
  MessageSquare,
  Pencil,
  Phone,
  RotateCcw,
  Send,
  User,
  Users,
} from 'lucide-react';
import { PROFILE } from '../donnees/portfolio';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const SUBJECT_OPTIONS = [
  {
    id: 'Collaboration sur un projet',
    label: 'Collaboration sur un projet',
    icon: Users,
  },
  { id: 'Question', label: 'Question', icon: HelpCircle },
];

const MAX_MESSAGE_LENGTH = 1000;

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(SUBJECT_OPTIONS[0].id);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [statusMessage, setStatusMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  /* Copie l'adresse e-mail ou le téléphone avec confirmation visuelle */
  const handleCopy = async (field: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  /* Réinitialise intégralement le formulaire */
  const handleReset = () => {
    setName('');
    setEmail('');
    setSubject(SUBJECT_OPTIONS[0].id);
    setMessage('');
    setErrors({});
    setStatusMessage('');
  };

  /* Valide les champs puis envoie via endpoint configuré ou client mailto */
  const handleSubmit = async (e: React.FormEvent) => {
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

    if (PROFILE.contactEndpoint) {
      try {
        setIsSubmitting(true);
        setStatusMessage('');
        const response = await fetch(PROFILE.contactEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            subject,
            message: trimmedMessage,
          }),
        });
        if (!response.ok) {
          throw new Error('HTTP error');
        }
        setName('');
        setEmail('');
        setMessage('');
        setStatusMessage('Votre message a bien été envoyé. Merci !');
        return;
      } catch {
        setStatusMessage(
          'Envoi direct indisponible : utilisez l’adresse e-mail directe ci-contre.'
        );
        return;
      } finally {
        setIsSubmitting(false);
      }
    }

    const encodedSubject = encodeURIComponent(`${subject} — ${trimmedName}`);
    const encodedBody = encodeURIComponent(
      `${trimmedMessage}\n\n${trimmedName} (${trimmedEmail})`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${encodedSubject}&body=${encodedBody}`;
    setStatusMessage(
      'Votre application e-mail s’ouvre : envoyez le message pour finaliser.'
    );
  };

  return (
    <section
      id="contact"
      className="contact-section py-12 sm:py-16"
    >
      {/* Courbes décoratives jaunes aux angles de la section */}
      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        fill="none"
        className="pointer-events-none absolute -top-2 -left-2 w-24 h-24 opacity-95"
      >
        <path d="M0 0H76C52 38 28 62 0 84V0Z" fill="#FFD500" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        fill="none"
        className="pointer-events-none absolute -bottom-2 -left-2 w-24 h-24 opacity-95"
      >
        <path d="M0 120H78C48 90 26 66 0 42V120Z" fill="#FFD500" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        fill="none"
        className="pointer-events-none absolute -bottom-2 -right-2 w-24 h-24 opacity-95"
      >
        <path d="M120 120H42C72 90 94 66 120 42V120Z" fill="#FFD500" />
      </svg>

      {/* Conteneur pleine largeur */}
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
        {/* En-tête de section unifié */}
        <div className="mb-8">
          <div className="flex items-center gap-4 pb-5">
            <span
              aria-hidden="true"
              className="w-11 h-11 rounded-xl bg-[#FFD500] text-[#111827] flex items-center justify-center shrink-0"
            >
              <Mail className="w-6 h-6" />
            </span>
            <span aria-hidden="true" className="w-[2px] h-8 bg-[#FFD500]" />
            <h2 className="font-display font-bold text-[clamp(1.9rem,3.6vw,2.6rem)] tracking-[-0.02em] text-white m-0">
              Contact
            </h2>
          </div>

          <div className="relative h-[1px] bg-white/15">
            <span
              aria-hidden="true"
              className="absolute left-0 top-0 w-24 h-[2px] bg-[#FFD500]"
            />
          </div>
        </div>

        {/* Grille pleine largeur : Messagerie à gauche, Formulaire blanc à droite */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.82fr_1.48fr] gap-6 lg:gap-8 items-stretch">
          {/* COLONNE GAUCHE : Messagerie & Coordonnées directes */}
          <aside className="flex flex-col justify-between gap-7 py-2 text-white">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#FFD500]/15 text-[#FFD500]">
                  <MessageSquare className="w-6 h-6" aria-hidden="true" />
                </span>
                <span className="font-display font-bold text-xl sm:text-2xl text-white">
                  Messagerie
                </span>
              </div>

              <h3 className="font-display font-bold text-[1.9rem] sm:text-[2.2rem] leading-tight m-0">
                <span className="text-white">Coordonnées </span>
                <span className="text-[#FFD500]">directes</span>
              </h3>

              <span
                aria-hidden="true"
                className="block w-14 h-[3px] rounded-full bg-[#FFD500] mt-3"
              />
            </div>

            {/* 4 cartes de coordonnées directes */}
            <div className="space-y-3">
              {/* E-mail */}
              <div className="contact-aside-row px-4 py-3.5 flex items-center justify-between gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3.5 text-white no-underline group min-w-0"
                >
                  <span className="w-11 h-11 rounded-full bg-[#FFD500] text-[#111111] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <small className="block text-sm font-bold text-white">
                      E-mail
                    </small>
                    <span className="block text-sm text-[#E5E7EB] truncate group-hover:text-[#FFD500] transition-colors">
                      {PROFILE.email}
                    </span>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy('email', PROFILE.email)}
                  aria-label="Copier l'adresse e-mail"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#262932] border border-white/15 hover:bg-[#FFD500] hover:border-[#FFD500] hover:text-[#111111] text-white text-xs font-bold transition-colors cursor-pointer shrink-0"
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

              {/* Téléphone */}
              <div className="contact-aside-row px-4 py-3.5 flex items-center justify-between gap-3">
                <a
                  href={PROFILE.phoneHref}
                  className="flex items-center gap-3.5 text-white no-underline group min-w-0"
                >
                  <span className="w-11 h-11 rounded-full bg-[#FFD500] text-[#111111] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <small className="block text-sm font-bold text-white">
                      Téléphone
                    </small>
                    <span className="block text-sm text-[#E5E7EB] tabular-nums group-hover:text-[#FFD500] transition-colors">
                      {PROFILE.phone}
                    </span>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy('phone', PROFILE.phone)}
                  aria-label="Copier le numéro de téléphone"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#262932] border border-white/15 hover:bg-[#FFD500] hover:border-[#FFD500] hover:text-[#111111] text-white text-xs font-bold transition-colors cursor-pointer shrink-0"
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

              {/* Dépôt GitHub */}
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-aside-row px-4 py-3.5 flex items-center justify-between gap-3 text-white no-underline group"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-11 h-11 rounded-full bg-[#FFD500] text-[#111111] flex items-center justify-center shrink-0">
                    <Github className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <small className="block text-sm font-bold text-white">
                      Dépôt GitHub
                    </small>
                    <span className="block text-sm text-[#E5E7EB] truncate group-hover:text-[#FFD500] transition-colors">
                      {PROFILE.githubLabel}
                    </span>
                  </div>
                </div>

                <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#262932] border border-white/15 text-[#E5E7EB] group-hover:bg-[#FFD500] group-hover:border-[#FFD500] group-hover:text-[#111111] transition-colors shrink-0">
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </span>
              </a>

              {/* Localisation */}
              <div className="contact-aside-row px-4 py-3.5 flex items-center gap-3.5 text-white">
                <span className="w-11 h-11 rounded-full bg-[#FFD500] text-[#111111] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <small className="block text-sm font-bold text-white">
                    Localisation
                  </small>
                  <span className="block text-sm text-[#E5E7EB]">
                    {PROFILE.location}
                  </span>
                </div>
              </div>
            </div>
          </aside>

          {/* COLONNE DROITE : Formulaire blanc structuré et très lisible */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="contact-form-panel flex flex-col justify-between gap-5 p-6 sm:p-8"
          >
            <div className="space-y-5">
              {/* En-tête du formulaire */}
              <div className="flex flex-wrap items-center gap-4 pb-5 border-b border-[#E2E8F0] dark:border-white/12">
                <span className="w-13 h-13 rounded-full bg-[#FFE885] text-[#111827] flex items-center justify-center shrink-0">
                  <MessageSquare className="w-6 h-6" aria-hidden="true" />
                </span>
                <div className="pl-4 border-l-2 border-[#FFD500]">
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-[#111827] dark:text-white m-0">
                    Envoyer un message
                  </h3>
                  <p className="m-0 mt-0.5 text-sm text-[#374151] dark:text-[#CBD5E1]">
                    Écrivez-moi, je vous répondrai dans les meilleurs délais.
                  </p>
                </div>
              </div>

              {/* Sélecteur Objet du message */}
              <div>
                <div className="flex items-center gap-2 mb-2.5">
                  <span
                    aria-hidden="true"
                    className="w-[3px] h-4 rounded-full bg-[#FFD500]"
                  />
                  <span className="font-bold text-base text-[#111827] dark:text-white">
                    Objet du message
                  </span>
                </div>

                <div
                  role="radiogroup"
                  aria-label="Objet du message"
                  className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                >
                  {SUBJECT_OPTIONS.map((opt) => {
                    const isSelected = subject === opt.id;
                    const Icon = opt.icon;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => setSubject(opt.id)}
                        className={`inline-flex items-center justify-center gap-2.5 px-3.5 py-3 rounded-xl text-sm font-bold text-center cursor-pointer transition-all duration-150 border ${
                          isSelected
                            ? 'bg-[#FFD500] border-[#EAB308] text-[#111827] shadow-sm'
                            : 'bg-[#F1F4F8] border-[#CBD5E1] text-[#111827] hover:bg-[#E2E8F0] dark:bg-[#222836] dark:border-white/15 dark:text-white dark:hover:bg-[#2B3244]'
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span className="leading-tight">{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Champs Nom complet et Adresse e-mail */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="grid gap-1.5 text-base font-bold text-[#111827] dark:text-white">
                  <span className="inline-flex items-center gap-2">
                    <User className="w-4 h-4 text-[#111827] dark:text-[#FFD500]" aria-hidden="true" />
                    <span>Nom complet</span>
                  </span>
                  <div className="relative">
                    <User
                      className="w-4 h-4 text-[#374151] dark:text-[#CBD5E1] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="f-name"
                      type="text"
                      placeholder="Ex : Moussa Traoré"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={`contact-field-input pl-10 pr-4 py-3 text-base font-normal ${
                        errors.name ? '!border-[#DC2626]' : ''
                      }`}
                    />
                  </div>
                  {errors.name && (
                    <span className="text-xs font-bold text-[#B91C1C] dark:text-[#FCA5A5]">
                      {errors.name}
                    </span>
                  )}
                </label>

                <label className="grid gap-1.5 text-base font-bold text-[#111827] dark:text-white">
                  <span className="inline-flex items-center gap-2">
                    <Mail className="w-4 h-4 text-[#111827] dark:text-[#FFD500]" aria-hidden="true" />
                    <span>Adresse e-mail</span>
                  </span>
                  <div className="relative">
                    <Mail
                      className="w-4 h-4 text-[#374151] dark:text-[#CBD5E1] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="f-mail"
                      type="email"
                      placeholder="votre@email.com"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={`contact-field-input pl-10 pr-4 py-3 text-base font-normal ${
                        errors.email ? '!border-[#DC2626]' : ''
                      }`}
                    />
                  </div>
                  {errors.email && (
                    <span className="text-xs font-bold text-[#B91C1C] dark:text-[#FCA5A5]">
                      {errors.email}
                    </span>
                  )}
                </label>
              </div>

              {/* Champ Message avec compteur */}
              <label className="grid gap-1.5 text-base font-bold text-[#111827] dark:text-white">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2">
                    <Pencil className="w-4 h-4 text-[#111827] dark:text-[#FFD500]" aria-hidden="true" />
                    <span>Message *</span>
                  </span>
                  <span className="text-sm font-bold text-[#374151] dark:text-[#CBD5E1] tabular-nums">
                    {message.length} / {MAX_MESSAGE_LENGTH}
                  </span>
                </div>
                <textarea
                  id="f-msg"
                  maxLength={MAX_MESSAGE_LENGTH}
                  placeholder="Décrivez brièvement votre besoin, le contexte du stage ou du projet..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className={`contact-field-textarea min-h-[132px] px-4 py-3 text-base font-normal resize-y ${
                    errors.message ? '!border-[#DC2626]' : ''
                  }`}
                />
                {errors.message && (
                  <span className="text-xs font-bold text-[#B91C1C] dark:text-[#FCA5A5]">
                    {errors.message}
                  </span>
                )}
              </label>
            </div>

            {/* Boutons d'envoi et de réinitialisation */}
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#FFD500] text-[#111827] font-bold text-base cursor-pointer transition-colors duration-150 hover:bg-[#111827] hover:text-white dark:hover:bg-white dark:hover:text-[#111827] min-h-[48px] disabled:opacity-60 disabled:cursor-wait"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>{isSubmitting ? 'Envoi en cours...' : 'Envoyer le message'}</span>
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white dark:bg-[#222836] border-[1.5px] border-[#111827] dark:border-white/25 text-[#111827] dark:text-white font-bold text-base cursor-pointer transition-colors duration-150 hover:bg-[#F1F4F8] dark:hover:bg-[#2C3345] min-h-[48px]"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Réinitialiser</span>
              </button>

              {statusMessage && (
                <p role="status" className="m-0 font-bold text-sm text-[#111827] dark:text-white">
                  {statusMessage}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
