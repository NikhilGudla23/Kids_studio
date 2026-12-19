import React, { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Clock,
  Copy,
  Edit3,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';
import { PageMeta } from '../components/layout/PageMeta';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { Toast } from '../components/ui/Toast';
import { FaqList } from '../components/sections/FaqList';
import { PACKAGES, type PackageId } from '../data/packages';
import { AGE_OPTIONS, PHOTOGRAPHY_TYPES, TIME_SLOTS } from '../data/slots';
import { STUDIO } from '../data/studio';
import { useBookingDraft } from '../hooks/useBookingDraft';
import { formatBookingDate, getMaxDateIso, getTodayIso } from '../lib/formatDate';
import { validateBookingStep, type FieldErrors } from '../lib/validate';
import { submitBooking } from '../services/whatsapp';
import { track } from '../lib/track';

const STEPS = [
  { number: 1, label: 'About you' },
  { number: 2, label: 'Package & type' },
  { number: 3, label: 'Date & slot' },
  { number: 4, label: 'Review & send' },
];

export const Booking: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { draft, updateDraft, clearDraft } = useBookingDraft();

  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [errorSummary, setErrorSummary] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const [submitted, setSubmitted] = useState<{
    whatsappUrl: string;
    message: string;
    snapshot: typeof draft;
  } | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);
  const appliedPresetRef = useRef(false);

  // Apply URL query presets once on mount (/book?package=indoor&type=cake-smash)
  useEffect(() => {
    if (appliedPresetRef.current) return;
    const pkgParam = searchParams.get('package');
    const typeParam = searchParams.get('type');
    const patch: Partial<typeof draft> = {};

    if (pkgParam === 'indoor' || pkgParam === 'outdoor') {
      patch.packageId = pkgParam;
    }
    if (typeParam && PHOTOGRAPHY_TYPES.some((t) => t.id === typeParam)) {
      patch.photographyType = typeParam;
    }
    if (Object.keys(patch).length > 0) {
      updateDraft(patch);
    }
    appliedPresetRef.current = true;
  }, [searchParams, updateDraft]);

  const focusFirstError = (fieldErrors: FieldErrors) => {
    const firstKey = Object.keys(fieldErrors)[0];
    if (!firstKey) return;
    const el = formRef.current?.querySelector<HTMLElement>(`[name="${firstKey}"]`);
    el?.focus();
  };

  const handleNext = () => {
    const stepErrors = validateBookingStep(step, draft);
    setErrors(stepErrors);
    if (Object.keys(stepErrors).length > 0) {
      setErrorSummary('Please fix the highlighted fields before continuing.');
      window.setTimeout(() => focusFirstError(stepErrors), 20);
      return;
    }
    setErrorSummary('');
    setStep((s) => Math.min(4, s + 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    setErrors({});
    setErrorSummary('');
    setStep((s) => Math.max(1, s - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToStep = (target: number) => {
    setErrors({});
    setErrorSummary('');
    setStep(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSend = async (event: React.FormEvent) => {
    event.preventDefault();
    if (step < 4) {
      handleNext();
      return;
    }

    // Re-validate steps 1–3 before final send
    for (const s of [1, 2, 3]) {
      const stepErrors = validateBookingStep(s, draft);
      if (Object.keys(stepErrors).length > 0) {
        setStep(s);
        setErrors(stepErrors);
        setErrorSummary('Please complete the missing details before sending your enquiry.');
        window.setTimeout(() => focusFirstError(stepErrors), 20);
        return;
      }
    }

    setSubmitting(true);
    try {
      const snapshot = { ...draft };
      const { whatsappUrl, message } = await submitBooking(snapshot);
      track('whatsapp_send', { package: snapshot.packageId, type: snapshot.photographyType });
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      setSubmitted({ whatsappUrl, message, snapshot });
      clearDraft();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyMessage = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setToastMsg('Enquiry message copied. Paste it in WhatsApp anytime.');
    } catch {
      setToastMsg('Could not copy automatically. Please select and copy the message below.');
    }
  };

  const handleStartOver = () => {
    clearDraft();
    setErrors({});
    setErrorSummary('');
    setConfirmReset(false);
    setStep(1);
    setToastMsg('Booking form cleared.');
  };

  const selectedPackage = PACKAGES.find((p) => p.id === draft.packageId);
  const selectedType = PHOTOGRAPHY_TYPES.find((t) => t.id === draft.photographyType);
  const selectedSlot = TIME_SLOTS.find((s) => s.id === draft.slotId);

  const todayIso = getTodayIso();
  const maxDateIso = getMaxDateIso(90);

  return (
    <>
      <PageMeta
        title={`Book Your Session | ${STUDIO.displayName}, Kukatpally KPHB`}
        description="Send a photography enquiry to Dreamland Kids Studio, Kukatpally KPHB. Pick your package, preferred date, and 3-hour slot, and confirm directly on WhatsApp."
        canonicalPath="/book"
      />

      <section className="pt-10 pb-16 lg:pt-14 lg:pb-24">
        <div className="container-studio max-w-3xl">
          <SectionHeading
            as="h1"
            eyebrow="Booking enquiry"
            title="Request your preferred slot"
            description="No payment needed now. Fill in these quick details and send your enquiry on WhatsApp — the studio will confirm availability and final price."
            className="mb-8"
          />

          {/* Thank-you panel after sending */}
          {submitted ? (
            <div className="rounded-lg border border-mint bg-mint-tint p-7 sm:p-10 shadow-soft flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <span className="w-12 h-12 rounded-full bg-white border border-mint flex items-center justify-center shrink-0">
                  <Check className="w-6 h-6 text-cocoa" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display font-bold text-2xl sm:text-3xl text-cocoa">
                    Enquiry ready in WhatsApp
                  </h2>
                  <p className="text-caption text-cocoa-soft">
                    Nothing is booked until {STUDIO.displayName} confirms on WhatsApp.
                  </p>
                </div>
              </div>

              <div className="rounded-md bg-white border border-border p-5 text-caption text-cocoa leading-relaxed">
                <p className="font-semibold mb-2">What happens next</p>
                <ol className="list-decimal list-inside space-y-1.5 text-cocoa-soft">
                  <li>Send the pre-filled message in the WhatsApp tab that just opened.</li>
                  <li>Our team will reply to confirm slot availability and the final package price.</li>
                  <li>If WhatsApp didn’t open automatically, use the button or copy the message below.</li>
                </ol>
              </div>

              <div className="rounded-md bg-white border border-border p-5">
                <p className="text-[12px] font-bold uppercase tracking-wider text-cocoa-soft mb-2">
                  Your enquiry message
                </p>
                <pre className="whitespace-pre-wrap font-sans text-caption text-cocoa leading-relaxed">
                  {submitted.message}
                </pre>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button
                  href={submitted.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  Open WhatsApp again
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => handleCopyMessage(submitted.message)}
                >
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  Copy message
                </Button>
                <Button variant="text" to="/">
                  Back to Home
                </Button>
              </div>
            </div>
          ) : (
            <>
              {/* Stepper progress indicator */}
              <nav aria-label="Booking progress" className="mb-8">
                <ol className="grid grid-cols-4 gap-2">
                  {STEPS.map((s) => {
                    const isActive = step === s.number;
                    const isDone = step > s.number;
                    return (
                      <li key={s.number} className="flex flex-col gap-1.5">
                        <div
                          className={`h-2 rounded-pill transition-colors ${
                            isActive
                              ? 'bg-coral'
                              : isDone
                                ? 'bg-cocoa'
                                : 'bg-border'
                          }`}
                        />
                        <span
                          className={`text-[12px] font-semibold leading-tight ${
                            isActive
                              ? 'text-coral-deep'
                              : isDone
                                ? 'text-cocoa'
                                : 'text-cocoa-soft'
                          }`}
                        >
                          {s.number}. {s.label}
                        </span>
                      </li>
                    );
                  })}
                </ol>
              </nav>

              {/* Inline live error announcement */}
              <div aria-live="assertive" className="mb-4">
                {errorSummary && (
                  <p className="rounded-md border border-error/30 bg-error-bg px-4 py-3 text-caption font-medium text-error">
                    {errorSummary}
                  </p>
                )}
              </div>

              <form
                ref={formRef}
                onSubmit={handleSend}
                noValidate
                className="rounded-lg border border-border bg-white p-6 sm:p-8 shadow-soft flex flex-col gap-6"
              >
                {/* STEP 1: About you and your little one */}
                {step === 1 && (
                  <div className="flex flex-col gap-5">
                    <div>
                      <h2 className="font-display font-bold text-2xl text-cocoa">
                        About you & your little one
                      </h2>
                      <p className="text-caption text-cocoa-soft mt-1">
                        Your progress is saved automatically on this device for 7 days.
                      </p>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="parentName" className="text-caption font-semibold text-cocoa">
                        Parent name <span className="text-coral-deep">*</span>
                      </label>
                      <input
                        id="parentName"
                        name="parentName"
                        type="text"
                        autoComplete="name"
                        value={draft.parentName}
                        onChange={(e) => {
                          updateDraft({ parentName: e.target.value });
                          if (errors.parentName) setErrors((p) => ({ ...p, parentName: undefined }));
                        }}
                        placeholder="e.g., Priya Reddy"
                        aria-invalid={Boolean(errors.parentName)}
                        aria-describedby={errors.parentName ? 'parentName-err' : undefined}
                        className="min-h-[48px] w-full rounded-sm border border-border bg-cream px-4 text-body text-cocoa placeholder:text-cocoa-soft/60 focus:border-coral-deep"
                      />
                      {errors.parentName && (
                        <p id="parentName-err" className="text-caption text-error">
                          {errors.parentName}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="phone" className="text-caption font-semibold text-cocoa">
                        Mobile / WhatsApp number <span className="text-coral-deep">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        value={draft.phone}
                        onChange={(e) => {
                          updateDraft({ phone: e.target.value });
                          if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                        }}
                        placeholder="10-digit number (accepts +91)"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'phone-err' : undefined}
                        className="min-h-[48px] w-full rounded-sm border border-border bg-cream px-4 text-body text-cocoa placeholder:text-cocoa-soft/60 focus:border-coral-deep"
                      />
                      {errors.phone && (
                        <p id="phone-err" className="text-caption text-error">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="childName" className="text-caption font-semibold text-cocoa">
                          Child’s name <span className="text-cocoa-soft font-normal">(optional)</span>
                        </label>
                        <input
                          id="childName"
                          name="childName"
                          type="text"
                          value={draft.childName}
                          onChange={(e) => updateDraft({ childName: e.target.value })}
                          placeholder="e.g., Aarav"
                          className="min-h-[48px] w-full rounded-sm border border-border bg-cream px-4 text-body text-cocoa placeholder:text-cocoa-soft/60 focus:border-coral-deep"
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="childAge" className="text-caption font-semibold text-cocoa">
                          Child’s age <span className="text-coral-deep">*</span>
                        </label>
                        <select
                          id="childAge"
                          name="childAge"
                          value={draft.childAge}
                          onChange={(e) => {
                            updateDraft({ childAge: e.target.value });
                            if (errors.childAge) setErrors((p) => ({ ...p, childAge: undefined }));
                          }}
                          aria-invalid={Boolean(errors.childAge)}
                          aria-describedby={errors.childAge ? 'childAge-err' : undefined}
                          className="min-h-[48px] w-full rounded-sm border border-border bg-cream px-4 text-body text-cocoa focus:border-coral-deep"
                        >
                          <option value="">Select age</option>
                          {AGE_OPTIONS.map((age) => (
                            <option key={age} value={age}>
                              {age}
                            </option>
                          ))}
                        </select>
                        {errors.childAge && (
                          <p id="childAge-err" className="text-caption text-error">
                            {errors.childAge}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 2: What would you like? */}
                {step === 2 && (
                  <div className="flex flex-col gap-6">
                    <div>
                      <h2 className="font-display font-bold text-2xl text-cocoa">
                        What would you like?
                      </h2>
                      <p className="text-caption text-cocoa-soft mt-1">
                        Choose a package and shoot style. You can always customize themes with the
                        studio later.
                      </p>
                    </div>

                    <fieldset className="flex flex-col gap-3">
                      <legend className="text-caption font-semibold text-cocoa mb-1">
                        Select package <span className="text-coral-deep">*</span>
                      </legend>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {PACKAGES.map((pkg) => {
                          const checked = draft.packageId === pkg.id;
                          return (
                            <label
                              key={pkg.id}
                              className={`cursor-pointer rounded-md border p-4 transition-all ${
                                checked
                                  ? pkg.id === 'indoor'
                                    ? 'bg-mint-tint border-cocoa shadow-soft'
                                    : 'bg-aqua-tint border-cocoa shadow-soft'
                                  : 'bg-cream border-border hover:border-cocoa-soft'
                              }`}
                            >
                              <input
                                type="radio"
                                name="packageId"
                                value={pkg.id}
                                checked={checked}
                                onChange={() => {
                                  updateDraft({ packageId: pkg.id as PackageId });
                                  if (errors.packageId) {
                                    setErrors((p) => ({ ...p, packageId: undefined }));
                                  }
                                }}
                                className="sr-only"
                              />
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-display font-bold text-xl text-cocoa">
                                  {pkg.name}
                                </span>
                                <span
                                  className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                                    checked ? 'bg-cocoa border-cocoa text-cream' : 'border-cocoa-soft'
                                  }`}
                                >
                                  {checked && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                                </span>
                              </div>
                              <p className="font-display font-bold text-2xl text-cocoa mt-1">
                                {pkg.priceDisplay}
                              </p>
                              <p className="text-caption text-cocoa-soft mt-1">
                                {pkg.specs.themes} · {pkg.specs.editedPhotos} edited photos
                              </p>
                            </label>
                          );
                        })}
                      </div>
                      {errors.packageId && (
                        <p className="text-caption text-error">{errors.packageId}</p>
                      )}
                      {draft.packageId === 'outdoor' && (
                        <p className="rounded-sm bg-aqua-tint border border-aqua px-3.5 py-2.5 text-caption text-cocoa">
                          Location and props are confirmed with the studio.
                        </p>
                      )}
                      <p className="text-[12px] text-cocoa-soft">{STUDIO.priceDisclaimer}</p>
                    </fieldset>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="photographyType"
                        className="text-caption font-semibold text-cocoa"
                      >
                        Photography type <span className="text-coral-deep">*</span>
                      </label>
                      <select
                        id="photographyType"
                        name="photographyType"
                        value={draft.photographyType}
                        onChange={(e) => {
                          updateDraft({ photographyType: e.target.value });
                          if (errors.photographyType) {
                            setErrors((p) => ({ ...p, photographyType: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.photographyType)}
                        className="min-h-[48px] w-full rounded-sm border border-border bg-cream px-4 text-body text-cocoa focus:border-coral-deep"
                      >
                        <option value="">Select photography type</option>
                        {PHOTOGRAPHY_TYPES.map((t) => (
                          <option key={t.id} value={t.id}>
                            {t.label}
                          </option>
                        ))}
                      </select>
                      {errors.photographyType && (
                        <p className="text-caption text-error">{errors.photographyType}</p>
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <label
                          htmlFor="specialRequests"
                          className="text-caption font-semibold text-cocoa"
                        >
                          Special requests or theme names{' '}
                          <span className="text-cocoa-soft font-normal">(optional)</span>
                        </label>
                        <span className="text-[12px] text-cocoa-soft">
                          {draft.specialRequests.length}/500
                        </span>
                      </div>
                      <textarea
                        id="specialRequests"
                        name="specialRequests"
                        rows={3}
                        maxLength={500}
                        value={draft.specialRequests}
                        onChange={(e) => updateDraft({ specialRequests: e.target.value })}
                        placeholder="e.g., Interested in yellow One door and traditional kurta theme"
                        className="w-full rounded-sm border border-border bg-cream p-3.5 text-body text-cocoa placeholder:text-cocoa-soft/60 focus:border-coral-deep"
                      />
                      {errors.specialRequests && (
                        <p className="text-caption text-error">{errors.specialRequests}</p>
                      )}
                    </div>
                  </div>
                )}

                {/* STEP 3: Pick a date and slot */}
                {step === 3 && (
                  <div className="flex flex-col gap-6">
                    <div>
                      <h2 className="font-display font-bold text-2xl text-cocoa">
                        Pick a preferred date & slot
                      </h2>
                      <p className="text-caption text-cocoa-soft mt-1">
                        This is your preferred time. The studio will confirm availability on
                        WhatsApp.
                      </p>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="preferredDate"
                        className="text-caption font-semibold text-cocoa flex items-center gap-2"
                      >
                        <Calendar className="w-4 h-4 text-coral-deep" aria-hidden="true" />
                        <span>
                          Preferred date <span className="text-coral-deep">*</span>
                        </span>
                      </label>
                      <input
                        id="preferredDate"
                        name="preferredDate"
                        type="date"
                        min={todayIso}
                        max={maxDateIso}
                        value={draft.preferredDate}
                        onChange={(e) => {
                          updateDraft({ preferredDate: e.target.value });
                          if (errors.preferredDate) {
                            setErrors((p) => ({ ...p, preferredDate: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.preferredDate)}
                        className="min-h-[48px] w-full rounded-sm border border-border bg-cream px-4 text-body text-cocoa focus:border-coral-deep"
                      />
                      {draft.preferredDate && (
                        <p className="text-caption text-cocoa-soft">
                          Selected: <strong className="text-cocoa">{formatBookingDate(draft.preferredDate)}</strong>
                        </p>
                      )}
                      {errors.preferredDate && (
                        <p className="text-caption text-error">{errors.preferredDate}</p>
                      )}
                    </div>

                    <fieldset className="flex flex-col gap-3">
                      <legend className="text-caption font-semibold text-cocoa flex items-center gap-2 mb-1">
                        <Clock className="w-4 h-4 text-coral-deep" aria-hidden="true" />
                        <span>
                          Preferred 3-hour slot <span className="text-coral-deep">*</span>
                        </span>
                      </legend>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {TIME_SLOTS.map((slot) => {
                          const checked = draft.slotId === slot.id;
                          return (
                            <label
                              key={slot.id}
                              className={`cursor-pointer rounded-md border p-4 transition-all ${
                                checked
                                  ? 'bg-mint-tint border-cocoa shadow-soft'
                                  : 'bg-cream border-border hover:border-cocoa-soft'
                              }`}
                            >
                              <input
                                type="radio"
                                name="slotId"
                                value={slot.id}
                                checked={checked}
                                onChange={() => {
                                  updateDraft({ slotId: slot.id });
                                  if (errors.slotId) {
                                    setErrors((p) => ({ ...p, slotId: undefined }));
                                  }
                                }}
                                className="sr-only"
                              />
                              <p className="font-display font-bold text-lg text-cocoa">
                                {slot.label}
                              </p>
                              <p className="text-caption font-medium text-cocoa mt-0.5">
                                {slot.timeRange}
                              </p>
                              <p className="text-[12px] text-cocoa-soft mt-1">
                                {slot.durationNote}
                              </p>
                            </label>
                          );
                        })}
                      </div>
                      {errors.slotId && (
                        <p className="text-caption text-error">{errors.slotId}</p>
                      )}
                    </fieldset>
                  </div>
                )}

                {/* STEP 4: Review and send */}
                {step === 4 && (
                  <div className="flex flex-col gap-5">
                    <div>
                      <h2 className="font-display font-bold text-2xl text-cocoa">
                        Review your enquiry
                      </h2>
                      <p className="text-caption text-cocoa-soft mt-1">
                        Double-check your details below, then send to {STUDIO.displayName} on
                        WhatsApp.
                      </p>
                    </div>

                    <div className="divide-y divide-border rounded-md border border-border bg-bg-soft">
                      <div className="p-4 flex items-start justify-between gap-4">
                        <div className="text-caption">
                          <p className="font-bold text-cocoa mb-1">About you & child</p>
                          <p className="text-cocoa-soft">Parent: {draft.parentName}</p>
                          <p className="text-cocoa-soft">Phone: {draft.phone}</p>
                          {draft.childName && (
                            <p className="text-cocoa-soft">Child: {draft.childName}</p>
                          )}
                          <p className="text-cocoa-soft">Age: {draft.childAge}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => goToStep(1)}
                          className="inline-flex items-center gap-1 text-caption font-semibold text-coral-deep underline underline-offset-4 shrink-0"
                        >
                          <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                          Edit
                        </button>
                      </div>

                      <div className="p-4 flex items-start justify-between gap-4">
                        <div className="text-caption">
                          <p className="font-bold text-cocoa mb-1">Package & shoot type</p>
                          <p className="text-cocoa-soft">
                            Package: {selectedPackage?.shortName ?? 'Not selected'}
                          </p>
                          <p className="text-cocoa-soft">
                            Type: {selectedType?.label ?? draft.photographyType}
                          </p>
                          {draft.specialRequests && (
                            <p className="text-cocoa-soft mt-1">
                              Notes: {draft.specialRequests}
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => goToStep(2)}
                          className="inline-flex items-center gap-1 text-caption font-semibold text-coral-deep underline underline-offset-4 shrink-0"
                        >
                          <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                          Edit
                        </button>
                      </div>

                      <div className="p-4 flex items-start justify-between gap-4">
                        <div className="text-caption">
                          <p className="font-bold text-cocoa mb-1">Preferred date & slot</p>
                          <p className="text-cocoa-soft">
                            Date: {formatBookingDate(draft.preferredDate)}
                          </p>
                          <p className="text-cocoa-soft">
                            Slot: {selectedSlot?.whatsappLabel ?? 'Not selected'}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => goToStep(3)}
                          className="inline-flex items-center gap-1 text-caption font-semibold text-coral-deep underline underline-offset-4 shrink-0"
                        >
                          <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                          Edit
                        </button>
                      </div>
                    </div>

                    <p className="text-caption text-cocoa-soft">
                      Opens WhatsApp in a new tab. Nothing is booked until the studio confirms.
                    </p>
                  </div>
                )}

                {/* Navigation buttons */}
                <div className="pt-4 border-t border-border flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    {step > 1 && (
                      <Button variant="secondary" onClick={handleBack}>
                        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                        Back
                      </Button>
                    )}

                    {!confirmReset ? (
                      <button
                        type="button"
                        onClick={() => setConfirmReset(true)}
                        className="inline-flex items-center gap-1.5 text-caption font-medium text-cocoa-soft hover:text-coral-deep px-2 py-2"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        Start over
                      </button>
                    ) : (
                      <span className="inline-flex items-center gap-2 text-caption">
                        <span className="text-cocoa-soft">Clear answers?</span>
                        <button
                          type="button"
                          onClick={handleStartOver}
                          className="font-semibold text-coral-deep underline underline-offset-2"
                        >
                          Yes, clear
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmReset(false)}
                          className="font-semibold text-cocoa underline underline-offset-2"
                        >
                          Keep
                        </button>
                      </span>
                    )}
                  </div>

                  {step < 4 ? (
                    <Button type="submit">
                      Next step
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Button>
                  ) : (
                    <Button type="submit" disabled={submitting}>
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      {submitting ? 'Opening WhatsApp...' : 'Send enquiry on WhatsApp'}
                    </Button>
                  )}
                </div>
              </form>
            </>
          )}

          {/* Short FAQ for reassurance */}
          <div className="mt-16">
            <SectionHeading
              eyebrow="Quick answers"
              title="Common booking questions"
              className="mb-6"
            />
            <FaqList showUnconfirmed={false} />
          </div>
        </div>
      </section>

      <Toast message={toastMsg} onClose={() => setToastMsg(null)} />
    </>
  );
};
