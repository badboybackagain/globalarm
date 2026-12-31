export type Enquiry = {
  name: string;
  organisation: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  consent: boolean;
};

export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

export const MESSAGE_LIMIT = 1200;

/** Order matches the form, so the first error is the first field to fix. */
export function validateEnquiry(enquiry: Enquiry): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (enquiry.name.trim().length < 2) errors.name = "Enter your name.";
  if (!enquiry.organisation.trim())
    errors.organisation = "Enter the name of your organisation.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(enquiry.email.trim()))
    errors.email = "Enter an email address, such as name@company.com.";
  const phone = enquiry.phone.trim();
  if (
    phone &&
    (!/^\+?[\d\s().-]+$/.test(phone) ||
      !/^\d{7,15}$/.test(phone.replace(/\D/g, "")))
  )
    errors.phone =
      "Enter a phone number with 7 to 15 digits, or leave it empty.";
  if (!enquiry.service) errors.service = "Choose the closest subject.";
  const length = enquiry.message.trim().length;
  if (length < 20)
    errors.message = "Describe your requirement in a sentence or two.";
  else if (length > MESSAGE_LIMIT)
    errors.message = `Shorten this to ${MESSAGE_LIMIT} characters. It is now ${length}.`;
  if (!enquiry.consent)
    errors.consent = "Confirm that you have read the privacy notice.";
  return errors;
}

/** Opens in the visitor's own email program. This website sends nothing. */
export function enquiryMailto(
  to: string,
  enquiry: Enquiry,
  serviceLabel: string,
) {
  const body = [
    enquiry.message.trim(),
    "",
    enquiry.name.trim(),
    enquiry.organisation.trim(),
    enquiry.phone.trim(),
  ]
    .join("\r\n")
    .trimEnd();
  return `mailto:${to}?subject=${encodeURIComponent(`Enquiry: ${serviceLabel}`)}&body=${encodeURIComponent(body)}`;
}
