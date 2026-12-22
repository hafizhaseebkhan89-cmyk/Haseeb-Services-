import {
  CLASS_SCHEDULE,
  NAZRA_PLANS,
  PHOTO_EDITING_SERVICES,
  WHATSAPP_DIGITS,
  type NazraOptionId,
  type PhotoServiceId,
} from '../data/services';

export interface NazraFormValues {
  planId: NazraOptionId;
  studentName: string;
  fatherName: string;
  contactNumber: string;
  location: string;
  website?: string; // honeypot anti-spam field
}

export interface PhotoFormValues {
  serviceId: PhotoServiceId;
  clientName: string;
  contactNumber: string;
  extraDetails: string;
  website?: string; // honeypot anti-spam field
}

export type ValidationErrors<T> = Partial<Record<keyof T, string>>;

/**
 * Strips control characters, angle brackets (prevents markup injection in copied/forwarded text),
 * and collapses repeated horizontal spaces while enforcing a strict max length.
 */
export function sanitizeText(value: string, maxLength: number, allowNewlines = false): string {
  const withoutControls = value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '');
  const withoutBrackets = withoutControls.replace(/[<>]/g, '');
  const normalized = allowNewlines
    ? withoutBrackets.replace(/\r\n/g, '\n').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n')
    : withoutBrackets.replace(/\s+/g, ' ');
  return normalized.trim().slice(0, maxLength);
}

/**
 * Normalizes a phone number by keeping digits and an optional leading '+'.
 */
export function sanitizePhoneInput(value: string): string {
  const trimmed = value.trim();
  const hasLeadingPlus = trimmed.startsWith('+');
  const cleaned = trimmed.replace(/[^\d]/g, '').slice(0, 15);
  return hasLeadingPlus ? `+${cleaned}` : cleaned;
}

export function isValidPhoneNumber(value: string): boolean {
  const digitsOnly = value.replace(/\D/g, '');
  return digitsOnly.length >= 10 && digitsOnly.length <= 15;
}

export function isValidPersonName(value: string): boolean {
  const clean = sanitizeText(value, 80);
  if (clean.length < 2) {
    return false;
  }
  return /^[\p{L}\p{M}\s.'-]+$/u.test(clean);
}

export function formatPkr(amount: number): string {
  return `PKR ${amount.toLocaleString('en-US')}`;
}

export function validateNazraForm(values: NazraFormValues): ValidationErrors<NazraFormValues> {
  const errors: ValidationErrors<NazraFormValues> = {};
  const planExists = NAZRA_PLANS.some((p) => p.id === values.planId);
  if (!planExists) {
    errors.planId = 'Please select a class category.';
  }

  const studentName = sanitizeText(values.studentName, 80);
  if (!studentName) {
    errors.studentName = 'Student name is required.';
  } else if (!isValidPersonName(studentName)) {
    errors.studentName = 'Enter a valid name using letters only.';
  }

  const fatherName = sanitizeText(values.fatherName, 80);
  if (!fatherName) {
    errors.fatherName = 'Father name is required.';
  } else if (!isValidPersonName(fatherName)) {
    errors.fatherName = 'Enter a valid name using letters only.';
  }

  const phone = sanitizePhoneInput(values.contactNumber);
  if (!phone) {
    errors.contactNumber = 'Contact number is required.';
  } else if (!isValidPhoneNumber(phone)) {
    errors.contactNumber = 'Enter a valid phone number (10 to 15 digits).';
  }

  const location = sanitizeText(values.location, 100);
  if (!location) {
    errors.location = 'Please enter your city or area.';
  } else if (location.length < 2) {
    errors.location = 'City or area must be at least 2 characters.';
  }

  return errors;
}

export function validatePhotoForm(values: PhotoFormValues): ValidationErrors<PhotoFormValues> {
  const errors: ValidationErrors<PhotoFormValues> = {};
  const serviceExists = PHOTO_EDITING_SERVICES.some((s) => s.id === values.serviceId);
  if (!serviceExists) {
    errors.serviceId = 'Please select an editing service.';
  }

  const clientName = sanitizeText(values.clientName, 80);
  if (!clientName) {
    errors.clientName = 'Client name is required.';
  } else if (!isValidPersonName(clientName)) {
    errors.clientName = 'Enter a valid name using letters only.';
  }

  const phone = sanitizePhoneInput(values.contactNumber);
  if (!phone) {
    errors.contactNumber = 'Contact number is required.';
  } else if (!isValidPhoneNumber(phone)) {
    errors.contactNumber = 'Enter a valid phone number (10 to 15 digits).';
  }

  if (values.extraDetails.length > 600) {
    errors.extraDetails = 'Details must be 600 characters or fewer.';
  }

  return errors;
}

export function buildNazraWhatsAppMessage(values: NazraFormValues): string {
  const plan = NAZRA_PLANS.find((item) => item.id === values.planId) ?? NAZRA_PLANS[0];
  const studentName = sanitizeText(values.studentName, 80);
  const fatherName = sanitizeText(values.fatherName, 80);
  const contactNumber = sanitizePhoneInput(values.contactNumber);
  const location = sanitizeText(values.location, 100);

  return [
    'Assalam-o-Alaikum, Haseeb Services!',
    'I would like to book Online Nazra Classes.',
    '',
    `Category: ${plan.name}`,
    `Monthly Fee: ${formatPkr(plan.monthlyFeePkr)}`,
    `Schedule: ${CLASS_SCHEDULE.teachingDaysShort} (${CLASS_SCHEDULE.timing})`,
    `Off Days: ${CLASS_SCHEDULE.offDaysShort}`,
    '',
    `Student Name: ${studentName}`,
    `Father Name: ${fatherName}`,
    `Contact Number: ${contactNumber}`,
    `Location: ${location}`,
  ].join('\n');
}

export function buildPhotoWhatsAppMessage(values: PhotoFormValues): string {
  const service =
    PHOTO_EDITING_SERVICES.find((item) => item.id === values.serviceId) ?? PHOTO_EDITING_SERVICES[0];
  const clientName = sanitizeText(values.clientName, 80);
  const contactNumber = sanitizePhoneInput(values.contactNumber);
  const extraDetails = sanitizeText(values.extraDetails, 600, true);

  const lines = [
    'Assalam-o-Alaikum, Haseeb Services!',
    'I would like to book a Photo Editing service.',
    '',
    `Service: ${service.name}`,
    `Rate: ${formatPkr(service.pricePerPhotoPkr)} per photo`,
    '',
    `Client Name: ${clientName}`,
    `Contact Number: ${contactNumber}`,
  ];

  if (extraDetails) {
    lines.push(`Extra Details: ${extraDetails}`);
  }

  return lines.join('\n');
}

/**
 * Generates a strictly scoped wa.me link with URL-encoded message text.
 */
export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_DIGITS}`;
  if (!message) {
    return base;
  }
  const safeMessage = sanitizeText(message, 1500, true);
  return `${base}?text=${encodeURIComponent(safeMessage)}`;
}

export function getDirectWhatsAppUrl(): string {
  return buildWhatsAppUrl('Assalam-o-Alaikum, I want to inquire about Haseeb Services.');
}
