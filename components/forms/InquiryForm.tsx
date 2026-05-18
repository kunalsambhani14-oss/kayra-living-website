"use client";

import { useActionState, useRef, useEffect } from "react";
import { submitInquiry, type InquiryState } from "@/app/actions/inquiry";
import { cn } from "@/lib/utils";

const PROJECT_TYPES: Array<{ value: string; label: string }> = [
  { value: "residential", label: "Residential Interior" },
  { value: "architect", label: "Architect / Studio Partnership" },
  { value: "sourcing", label: "Sourcing Trip" },
  { value: "other", label: "Other" },
];

const initialState: InquiryState = { status: "idle" };

export function InquiryForm() {
  const [state, action, isPending] = useActionState(submitInquiry, initialState);
  const formRef = useRef<HTMLFormElement | null>(null);

  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
    }
  }, [state.status]);

  if (state.status === "success") {
    return (
      <div className="border-t border-[var(--color-charcoal)]/12 pt-16">
        <div className="flex items-center gap-4 mb-8">
          <span className="block h-[1px] w-12 bg-[var(--color-gold)]" />
          <p className="label-eyebrow !text-[var(--color-gold)] !tracking-[0.28em]">
            Received
          </p>
        </div>
        <h3 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] tracking-[-0.012em] max-w-[28ch]">
          {state.message}
        </h3>
      </div>
    );
  }

  return (
    <form ref={formRef} action={action} className="space-y-12" noValidate>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-12">
        <Field
          label="Full Name"
          name="name"
          required
          autoComplete="name"
          error={state.errors?.name}
        />
        <Field
          label="Email"
          name="email"
          type="email"
          required
          autoComplete="email"
          error={state.errors?.email}
        />
        <Field
          label="Phone (Optional)"
          name="phone"
          type="tel"
          autoComplete="tel"
        />
        <Field
          label="Location"
          name="location"
          placeholder="City, country"
          autoComplete="address-level2"
        />
      </div>

      <fieldset>
        <legend className="label-eyebrow mb-6 block">
          Project Type{" "}
          {state.errors?.projectType && (
            <span className="ml-2 !tracking-[0.04em] text-[var(--color-gold)] normal-case lowercase">
              · {state.errors.projectType}
            </span>
          )}
        </legend>
        <div className="flex flex-wrap gap-x-3 gap-y-3">
          {PROJECT_TYPES.map((t, i) => (
            <label
              key={t.value}
              className="group relative inline-flex cursor-pointer"
            >
              <input
                type="radio"
                name="projectType"
                value={t.value}
                defaultChecked={i === 0}
                className="peer sr-only"
              />
              <span className="inline-flex items-center px-5 py-3 text-[0.68rem] tracking-[0.22em] uppercase border border-[var(--color-charcoal)]/20 text-[var(--color-stone)] transition-colors duration-500 peer-checked:border-[var(--color-charcoal)] peer-checked:text-[var(--color-charcoal)] hover:border-[var(--color-charcoal)]/50">
                {t.label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <Field
        label="About the Project"
        name="message"
        textarea
        required
        rows={5}
        placeholder="A short outline — scope, location, timing."
        error={state.errors?.message}
      />

      <div className="flex items-start gap-4">
        <input
          id="consent"
          type="checkbox"
          name="consent"
          className="mt-1 h-4 w-4 accent-[var(--color-charcoal)]"
        />
        <label
          htmlFor="consent"
          className="text-[0.85rem] leading-[1.6] text-[var(--color-stone)]"
        >
          I understand the studio takes a small number of new commissions each
          quarter and will respond when there is capacity.
          {state.errors?.consent && (
            <span className="ml-2 text-[var(--color-gold)]">
              · {state.errors.consent}
            </span>
          )}
        </label>
      </div>

      {state.status === "error" && state.message && !state.errors?.consent && (
        <p className="text-[0.875rem] text-[var(--color-gold)] tracking-[0.04em]">
          {state.message}
        </p>
      )}

      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8 pt-4">
        <button
          type="submit"
          disabled={isPending}
          className={cn(
            "inline-flex items-center justify-center px-10 py-4 text-[0.7rem] tracking-[0.24em] uppercase font-medium transition-colors duration-700",
            "bg-[var(--color-charcoal)] text-[var(--color-ivory)] hover:bg-[var(--color-obsidian)]",
            isPending && "opacity-60 cursor-wait"
          )}
        >
          {isPending ? "Sending…" : "Send Inquiry"}
        </button>
        <p className="text-[0.78rem] tracking-[0.04em] text-[var(--color-stone)] max-w-[34ch]">
          Or speak directly via{" "}
          <a
            href="https://wa.me/919111239992?text=Hello%20Kayra%20Living"
            target="_blank"
            rel="noopener noreferrer"
            className="link-luxe text-[var(--color-charcoal)]"
          >
            WhatsApp
          </a>
          .
        </p>
      </div>
    </form>
  );
}

type FieldProps = {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
  error?: string;
  textarea?: boolean;
  rows?: number;
};

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
  autoComplete,
  error,
  textarea,
  rows,
}: FieldProps) {
  const id = `f-${name}`;
  const inputClass = cn(
    "block w-full bg-transparent border-b pb-3 pt-2 text-[1rem] md:text-[1.0625rem] text-[var(--color-charcoal)] placeholder-[var(--color-stone)]/45 focus:outline-none transition-colors duration-500",
    error
      ? "border-[var(--color-gold)]"
      : "border-[var(--color-charcoal)]/20 focus:border-[var(--color-charcoal)]"
  );

  return (
    <div>
      <label
        htmlFor={id}
        className="label-eyebrow block mb-3"
      >
        {label}
        {error && (
          <span className="ml-2 !tracking-[0.04em] text-[var(--color-gold)] normal-case lowercase">
            · {error}
          </span>
        )}
      </label>
      {textarea ? (
        <textarea
          id={id}
          name={name}
          required={required}
          placeholder={placeholder}
          rows={rows ?? 4}
          className={inputClass}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          required={required}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className={inputClass}
        />
      )}
    </div>
  );
}
