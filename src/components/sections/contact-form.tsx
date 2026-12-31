"use client";

import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type SubmitEvent,
} from "react";

import { ButtonLabel, buttonStyle } from "@/components/ui/button-link";
import { siteConfig } from "@/config/site";
import {
  enquiryMailto,
  validateEnquiry,
  type Enquiry,
  type EnquiryErrors,
} from "@/lib/contact/validate";
import { cn } from "@/lib/utils";

export type ServiceGroup = {
  label: string;
  options: { value: string; label: string }[];
};

const control =
  "mt-2 w-full border border-input bg-background px-4 text-base text-foreground transition-colors duration-(--duration-fast) hover:border-foreground focus-visible:border-ring focus-visible:outline-2 focus-visible:outline-ring aria-invalid:border-destructive";

function Field({
  name,
  label,
  hint,
  error,
  children,
  className,
}: {
  name: keyof Enquiry;
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={name} className="font-bold">
        {label}
      </label>
      {hint && (
        <p id={`${name}-hint`} className="text-caption text-muted-foreground">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p id={`${name}-error`} className="mt-2 text-caption text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm({ groups }: { groups: ServiceGroup[] }) {
  const form = useRef<HTMLFormElement>(null);
  const result = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [mailto, setMailto] = useState<string | null>(null);

  // Links on service pages carry ?service=slug. Setting it here keeps the page
  // static, and an unknown value simply leaves the list unselected.
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("service");
    const select = form.current?.elements.namedItem("service");
    if (
      slug &&
      select instanceof HTMLSelectElement &&
      [...select.options].some((option) => option.value === slug)
    ) {
      select.value = slug;
    }
  }, []);

  const read = (): Enquiry => {
    const data = new FormData(form.current!);
    const text = (key: keyof Enquiry) => String(data.get(key) ?? "");
    return {
      name: text("name"),
      organisation: text("organisation"),
      email: text("email"),
      phone: text("phone"),
      service: text("service"),
      message: text("message"),
      consent: data.get("consent") === "on",
    };
  };

  const submit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const enquiry = read();
    const found = validateEnquiry(enquiry);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      setMailto(null);
      const field = form.current!.elements.namedItem(first);
      if (field instanceof HTMLElement) field.focus();
      return;
    }
    const label =
      groups
        .flatMap((group) => group.options)
        .find((option) => option.value === enquiry.service)?.label ?? "General";
    setMailto(enquiryMailto(siteConfig.email, enquiry, label));
    requestAnimationFrame(() => result.current?.focus());
  };

  // Once a field has an error, recheck it as it is corrected.
  const change = () => {
    setMailto(null);
    if (Object.keys(errors).length) {
      const next = validateEnquiry(read());
      setErrors(
        Object.fromEntries(
          Object.entries(next).filter(([key]) => key in errors),
        ),
      );
    }
  };

  const field = (name: keyof Enquiry, hint = false) => ({
    id: name,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby":
      [hint && `${name}-hint`, errors[name] && `${name}-error`]
        .filter(Boolean)
        .join(" ") || undefined,
  });

  return (
    // method="dialog" does nothing outside a dialog. If scripts fail, details
    // are never sent anywhere or written into the address bar.
    <form
      ref={form}
      method="dialog"
      noValidate
      onSubmit={submit}
      onChange={change}
      className="grid gap-x-8 gap-y-7 sm:grid-cols-2"
    >
      <Field name="name" label="Name" error={errors.name}>
        <input
          {...field("name")}
          type="text"
          autoComplete="name"
          required
          className={cn(control, "h-13")}
        />
      </Field>
      <Field
        name="organisation"
        label="Organisation"
        error={errors.organisation}
      >
        <input
          {...field("organisation")}
          type="text"
          autoComplete="organization"
          required
          className={cn(control, "h-13")}
        />
      </Field>
      <Field name="email" label="Work email" error={errors.email}>
        <input
          {...field("email")}
          type="email"
          inputMode="email"
          autoComplete="email"
          spellCheck={false}
          required
          className={cn(control, "h-13")}
        />
      </Field>
      <Field name="phone" label="Phone (optional)" error={errors.phone}>
        <input
          {...field("phone")}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          className={cn(control, "h-13")}
        />
      </Field>
      <Field
        name="service"
        label="Subject"
        error={errors.service}
        className="sm:col-span-2"
      >
        <select
          {...field("service")}
          defaultValue=""
          required
          className={cn(control, "h-13")}
        >
          <option value="" disabled>
            Choose the closest subject
          </option>
          {groups.map((group) => (
            <optgroup key={group.label} label={group.label}>
              {group.options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </Field>
      <Field
        name="message"
        label="Your requirement"
        hint="A few sentences are enough. Leave out account numbers, financial statements and identity documents."
        error={errors.message}
        className="sm:col-span-2"
      >
        <textarea
          {...field("message", true)}
          rows={6}
          required
          className={cn(control, "resize-y py-3")}
        />
      </Field>
      <div className="sm:col-span-2">
        <div className="flex gap-3.5">
          <input
            {...field("consent")}
            type="checkbox"
            required
            className="mt-0.5 size-6 shrink-0 accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          />
          <label htmlFor="consent">
            I have read the{" "}
            <Link href="/privacy" className="text-link underline">
              privacy notice
            </Link>
            .
          </label>
        </div>
        {errors.consent && (
          <p id="consent-error" className="mt-2 text-caption text-destructive">
            {errors.consent}
          </p>
        )}
      </div>
      <div className="sm:col-span-2">
        <button type="submit" className={buttonStyle("ink")}>
          <ButtonLabel>Check my enquiry</ButtonLabel>
        </button>
      </div>
      <div
        ref={result}
        tabIndex={-1}
        role="status"
        className="outline-none sm:col-span-2"
      >
        {mailto && (
          <div className="border-l-4 border-highlight bg-surface-mist p-6 sm:p-8">
            <p className="text-subheading font-bold">
              Nothing has been sent yet
            </p>
            <p className="mt-2 max-w-prose">
              Your details are complete, but this form is not connected to
              GlobalARM. Send the same message from your own email, or call{" "}
              <a
                href={siteConfig.phones[0].href}
                className="font-bold whitespace-nowrap text-link underline"
              >
                {siteConfig.phones[0].label}
              </a>
              .
            </p>
            <a href={mailto} className={buttonStyle("ink", "mt-6")}>
              <ButtonLabel>Open it in my email</ButtonLabel>
            </a>
          </div>
        )}
      </div>
    </form>
  );
}
