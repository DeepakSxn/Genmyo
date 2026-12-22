import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import CountryCodeCombobox from "@/components/CountryCodeCombobox";
import DateOfBirthPicker from "@/components/DateOfBirthPicker";
import { getWhatsAppUrl } from "@/config/whatsapp";
import { trackJoinBeat, trackWhatsappRedirect } from "@/lib/analytics";
import { isAdultDob } from "@/lib/ageFloor";
import { isValid, parse } from "date-fns";
import "./joinConversation.css";

export type JoinFormFields = {
  firstName: string;
  email: string;
  dob: string;
  country: string;
  countryCode: string;
  whatsapp: string;
  context?: string;
  termsAccepted: boolean;
};

type CountryRow = { code: string; flag: string; country: string };

const STEPS = ["name", "reach", "dob", "context", "terms"] as const;

const MOODS = ["Good", "Chilled", "Curious", "Excited", "Hopeful", "Open"];

const SAYS = [
  "What should we call you?",
  "Where can The Mirror reach you?",
  "When were you born?",
  "What's on your mind?",
  "One last tick, then we begin.",
];

type JoinConversationProps = {
  formData: JoinFormFields;
  errors: Partial<Record<keyof JoinFormFields, string>>;
  countries: CountryRow[];
  quizFromNav?: boolean;
  isSubmitting: boolean;
  alreadyRegistered: boolean;
  submitError: string | null;
  onChange: (field: keyof JoinFormFields, value: string | boolean) => void;
  onFieldFocus: (fieldName: string) => void;
  onSubmit: () => void;
};

function adultDob(value: string): boolean {
  const parsed = parse(value, "dd/MM/yyyy", new Date());
  return isValid(parsed) && isAdultDob(parsed, new Date());
}

function validateStep(step: number, data: JoinFormFields): string | null {
  if (step === 0) {
    const name = data.firstName.trim();
    if (!name) return "Name is required";
    if (name.length > 100) return "Must be less than 100 characters";
    return null;
  }
  if (step === 1) {
    if (!data.countryCode.trim() || !data.country.trim()) return "Select a country code";
    const number = data.whatsapp.trim();
    if (!number) return "WhatsApp number is required";
    if (number.length > 20) return "Please enter a valid number";
    if (!/^[0-9]+$/.test(number)) return "Digits only (no country code here)";
    const email = data.email.trim();
    if (!email) return "Email is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 255) {
      return "Please enter a valid email";
    }
    return null;
  }
  if (step === 2) {
    if (!data.dob.trim()) return "Date of birth is required";
    if (!adultDob(data.dob)) return "GenMyo is for adults 18 and over.";
    return null;
  }
  if (step === 3) {
    if ((data.context?.length ?? 0) > 500) return "Please keep it under 500 characters";
    return null;
  }
  if (!data.termsAccepted) return "You must accept the Terms & Conditions to continue";
  return null;
}

function MirrorMark({ mood }: { mood: "listen" | "joy" }) {
  return (
    <div className="join-halo">
      <div className="join-buddy" data-mood={mood} role="img" aria-label="The Mirror">
        <svg viewBox="0 0 160 190" aria-hidden="true">
          <defs>
            <linearGradient id="glass-join" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#fffdf9" />
              <stop offset="1" stopColor="#efe3cc" />
            </linearGradient>
          </defs>
          <ellipse className="shadow" cx="80" cy="182" rx="46" ry="6" />
          <g className="body">
            <path className="stem" d="M72 138h16l4 28H68z" />
            <rect className="stem" x="52" y="162" width="56" height="12" rx="6" />
            <circle className="frame" cx="80" cy="76" r="68" />
            <circle cx="80" cy="76" r="55" fill="url(#glass-join)" />
            <circle className="rim" cx="80" cy="76" r="55" />
            <g className="mark">
              <path d="M80.0 67.0L80.0 46.0M84.5 68.2L91.0 56.9M87.8 71.5L106.0 61.0M89.0 76.0L102.0 76.0M87.8 80.5L106.0 91.0M84.5 83.8L91.0 95.1M80.0 85.0L80.0 106.0M75.5 83.8L69.0 95.1M72.2 80.5L54.0 91.0M71.0 76.0L58.0 76.0M72.2 71.5L54.0 61.0M75.5 68.2L69.0 56.9" />
              <circle cx="80" cy="76" r="3.2" />
            </g>
            <path className="shine" d="M40 58c6-14 18-23 31-26" />
          </g>
        </svg>
      </div>
    </div>
  );
}

export function JoinConversation({
  formData,
  errors,
  countries,
  quizFromNav,
  isSubmitting,
  alreadyRegistered,
  submitError,
  onChange,
  onFieldFocus,
  onSubmit,
}: JoinConversationProps) {
  const [step, setStep] = useState(0);
  const [stepError, setStepError] = useState<string | null>(null);
  const last = step === STEPS.length - 1;

  useEffect(() => {
    trackJoinBeat({ beat: STEPS[step], action: "reached", index: step });
  }, [step]);

  useEffect(() => {
    const order: Array<{ index: number; message?: string }> = [
      { index: 0, message: errors.firstName },
      { index: 1, message: errors.countryCode || errors.country || errors.whatsapp || errors.email },
      { index: 2, message: errors.dob },
      { index: 3, message: errors.context },
      { index: 4, message: errors.termsAccepted },
    ];
    const hit = order.find((item) => item.message);
    if (!hit) return;
    setStep(hit.index);
    setStepError(hit.message || null);
  }, [
    errors.firstName,
    errors.country,
    errors.countryCode,
    errors.whatsapp,
    errors.email,
    errors.dob,
    errors.context,
    errors.termsAccepted,
  ]);

  useEffect(() => {
    const id = ["join-name", "join-phone", "join-dob", "join-context", "join-terms"][step];
    const node = document.getElementById(id);
    const focusable =
      node?.matches("input, textarea, button")
        ? node
        : node?.querySelector<HTMLElement>("button, input, textarea");
    focusable?.focus();
  }, [step]);

  const edit = (field: keyof JoinFormFields, value: string | boolean) => {
    setStepError(null);
    onChange(field, value);
  };

  const goForward = () => {
    const message = validateStep(step, formData);
    if (message) {
      setStepError(message);
      return;
    }
    setStepError(null);
    trackJoinBeat({ beat: STEPS[step], action: "completed", index: step });
    if (last) {
      onSubmit();
      return;
    }
    setStep((current) => current + 1);
  };

  const skipContext = () => {
    if (step !== 3) return;
    const message = validateStep(3, formData);
    if (message) {
      setStepError(message);
      return;
    }
    setStepError(null);
    trackJoinBeat({ beat: "context", action: "completed", index: 3 });
    setStep(4);
  };

  const shownError =
    stepError ||
    (step === 0 && errors.firstName) ||
    (step === 1 && (errors.countryCode || errors.country || errors.whatsapp || errors.email)) ||
    (step === 2 && errors.dob) ||
    (step === 3 && errors.context) ||
    (step === 4 && errors.termsAccepted) ||
    null;

  return (
    <div className="w-full max-w-[480px] text-center">
      <p className="v2-kicker">My First Moment · about a minute</p>
      <div
        className="mx-auto mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[hsl(var(--line))]"
        role="progressbar"
        aria-label="Sign-up progress"
        aria-valuemin={1}
        aria-valuemax={STEPS.length}
        aria-valuenow={step + 1}
        aria-valuetext={`Step ${step + 1} of ${STEPS.length}`}
      >
        <div
          className="h-full bg-[hsl(var(--gold))]"
          style={{ width: `${Math.round(((step + 1) / STEPS.length) * 100)}%` }}
        />
      </div>
      <p className="mt-2 text-sm text-[hsl(var(--muted))]">Step {step + 1} of {STEPS.length}</p>
      <h1 className="mx-auto mt-4 max-w-[18ch] font-serif text-[clamp(2rem,4vw,2.6rem)] font-medium leading-tight text-[hsl(var(--ink))]">
        {SAYS[step]}
      </h1>
      <MirrorMark mood={last ? "joy" : "listen"} />

      <form
        className="mt-2 text-left"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          if (!isSubmitting) goForward();
        }}
      >
        {step === 0 && (
          <div>
            <Label htmlFor="join-name">Name</Label>
            <Input
              id="join-name"
              className="mt-1.5"
              autoComplete="name"
              maxLength={100}
              value={formData.firstName}
              onFocus={() => onFieldFocus("firstName")}
              onChange={(event) => edit("firstName", event.target.value)}
            />
          </div>
        )}

        {step === 1 && (
          <div className="space-y-4">
            <div>
              <p className="text-sm font-medium leading-none">Phone number on WhatsApp</p>
              <div className="mt-1.5 grid grid-cols-[minmax(9.5rem,0.85fr)_1.15fr] gap-2">
                <CountryCodeCombobox
                  countries={countries}
                  value={formData.countryCode}
                  selectedCountry={formData.country}
                  hasError={Boolean(errors.countryCode || errors.country)}
                  onChange={(code) => edit("countryCode", code)}
                  onPick={(row) => edit("country", row.country)}
                />
                <Input
                  id="join-phone"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  maxLength={20}
                  placeholder="Phone number"
                  aria-label="WhatsApp number without country code"
                  value={formData.whatsapp}
                  onFocus={() => onFieldFocus("whatsapp")}
                  onChange={(event) =>
                    edit("whatsapp", event.target.value.replace(/\D/g, "").slice(0, 20))
                  }
                />
              </div>
              <p className="mt-1.5 text-sm text-[hsl(var(--body))]" aria-live="polite">
                {formData.country
                  ? <>Country: <strong>{formData.country}</strong>, taken from your country code.</>
                  : "Choose your country code. The country is taken from that code."}
              </p>
            </div>
            <div>
              <Label htmlFor="join-email">Email</Label>
              <Input
                id="join-email"
                className="mt-1.5"
                type="email"
                inputMode="email"
                autoComplete="email"
                maxLength={255}
                value={formData.email}
                onFocus={() => onFieldFocus("email")}
                onChange={(event) => edit("email", event.target.value)}
              />
            </div>
            {alreadyRegistered && (
              <div className="rounded-2xl border border-[hsl(var(--line))] bg-[hsl(var(--sand))] p-4">
                <p className="text-sm text-[hsl(var(--ink))]">This number is already registered.</p>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsappRedirect("button")}
                  className="v2-btn mt-3 w-full"
                >
                  Open WhatsApp
                </a>
              </div>
            )}
          </div>
        )}

        {step === 2 && (
          <div>
            <Label id="join-dob-label">Date of birth</Label>
            <div className="mt-1.5" onFocus={() => onFieldFocus("dob")}>
              <DateOfBirthPicker
                id="join-dob"
                value={formData.dob}
                hasError={Boolean(errors.dob)}
                onChange={(value) => edit("dob", value)}
              />
            </div>
            <p className="mt-2 text-sm text-[hsl(var(--body))]">
              We ask so reflection can be generation-aware. Not for ads. GenMyo is for adults 18 and over.
            </p>
          </div>
        )}

        {step === 3 && (
          <div>
            <Label htmlFor="join-context">
              Optional <span className="font-normal text-[hsl(var(--body))]">(you can skip this)</span>
            </Label>
            {quizFromNav && formData.context?.trim() && (
              <p className="mt-1 text-sm text-[hsl(var(--body))]">Brought across from your quiz. You can edit it or leave it.</p>
            )}
            <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="How you are arriving">
              {MOODS.map((mood) => {
                const pressed = formData.context === mood;
                return (
                  <button
                    key={mood}
                    type="button"
                    aria-pressed={pressed}
                    className={`rounded-full border px-3 py-1.5 text-sm ${
                      pressed
                        ? "border-[hsl(var(--ink))] bg-[hsl(var(--sand))]"
                        : "border-[hsl(var(--line-strong))]"
                    }`}
                    onClick={() => edit("context", pressed ? "" : mood)}
                  >
                    {mood}
                  </button>
                );
              })}
            </div>
            <Textarea
              id="join-context"
              className="mt-3 min-h-[96px]"
              maxLength={500}
              value={formData.context || ""}
              onFocus={() => onFieldFocus("context")}
              onChange={(event) => edit("context", event.target.value)}
            />
          </div>
        )}

        {step === 4 && (
          <div className="flex items-start gap-3">
            <Checkbox
              id="join-terms"
              checked={formData.termsAccepted}
              onCheckedChange={(checked) => edit("termsAccepted", checked === true)}
              onFocus={() => onFieldFocus("termsAccepted")}
            />
            <Label htmlFor="join-terms" className="text-sm font-normal leading-relaxed">
              I accept the{" "}
              <Link to="/terms" className="underline underline-offset-2">Terms</Link>
              {" "}and acknowledge the{" "}
              <Link to="/privacy" className="underline underline-offset-2">Privacy Notice</Link>.
            </Label>
          </div>
        )}

        {(shownError || submitError) && (
          <p className="mt-3 text-sm text-[hsl(var(--clay-ink))]" role="alert">
            {shownError || submitError}
          </p>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {step === 0 ? (
            <Link to="/" className="v2-btn v2-btn-quiet">Cancel</Link>
          ) : (
            <button
              type="button"
              className="v2-btn v2-btn-quiet"
              onClick={() => {
                setStepError(null);
                setStep((current) => current - 1);
              }}
            >
              Back
            </button>
          )}
          {step === 3 && (
            <button type="button" className="v2-btn v2-btn-quiet" onClick={skipContext}>
              Skip
            </button>
          )}
          <button type="submit" className="v2-btn" disabled={isSubmitting}>
            {isSubmitting ? "One moment…" : last ? "Begin my journey" : "Continue"}
          </button>
        </div>
      </form>

      <p className="mt-6 text-sm text-[hsl(var(--body))]">
        AI-guided reflection, not medical or crisis care. Free to begin.
      </p>
    </div>
  );
}
