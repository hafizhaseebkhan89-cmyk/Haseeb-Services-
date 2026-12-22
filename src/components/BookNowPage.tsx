import { useRef, useState, type FormEvent } from 'react';
import { AlertCircle, Check, ChevronDown, Copy, ExternalLink, RotateCcw, Send } from 'lucide-react';
import {
  CLASS_SCHEDULE,
  NAZRA_PLANS,
  PHOTO_EDITING_SERVICES,
  WHATSAPP_DISPLAY,
  type BookingCategory,
  type NazraOptionId,
  type PhotoServiceId,
} from '../data/services';
import {
  buildNazraWhatsAppMessage,
  buildPhotoWhatsAppMessage,
  buildWhatsAppUrl,
  formatPkr,
  sanitizePhoneInput,
  validateNazraForm,
  validatePhotoForm,
  type NazraFormValues,
  type PhotoFormValues,
  type ValidationErrors,
} from '../utils/booking';

interface BookNowPageProps {
  activeCategory: BookingCategory;
  selectedNazraPlanId: NazraOptionId;
  selectedPhotoServiceId: PhotoServiceId;
  onCategoryChange: (category: BookingCategory) => void;
  onNazraPlanChange: (planId: NazraOptionId) => void;
  onPhotoServiceChange: (serviceId: PhotoServiceId) => void;
}

interface PreparedBooking {
  categoryLabel: string;
  message: string;
  whatsappUrl: string;
}

const SUBMISSION_COOLDOWN_MS = 2500;

export function BookNowPage({
  activeCategory,
  selectedNazraPlanId,
  selectedPhotoServiceId,
  onCategoryChange,
  onNazraPlanChange,
  onPhotoServiceChange,
}: BookNowPageProps) {
  // Nazra form state
  const [studentName, setStudentName] = useState('');
  const [fatherName, setFatherName] = useState('');
  const [nazraPhone, setNazraPhone] = useState('');
  const [location, setLocation] = useState('');
  const [nazraHoneypot, setNazraHoneypot] = useState('');
  const [nazraErrors, setNazraErrors] = useState<ValidationErrors<NazraFormValues>>({});

  // Photo editing form state
  const [clientName, setClientName] = useState('');
  const [photoPhone, setPhotoPhone] = useState('');
  const [extraDetails, setExtraDetails] = useState('');
  const [photoHoneypot, setPhotoHoneypot] = useState('');
  const [photoErrors, setPhotoErrors] = useState<ValidationErrors<PhotoFormValues>>({});

  // Confirmation & anti-spam cooldown state
  const [preparedBooking, setPreparedBooking] = useState<PreparedBooking | null>(null);
  const [copied, setCopied] = useState(false);
  const [cooldownActive, setCooldownActive] = useState(false);
  const launchAnchorRef = useRef<HTMLAnchorElement | null>(null);

  const activeNazraPlan =
    NAZRA_PLANS.find((plan) => plan.id === selectedNazraPlanId) ?? NAZRA_PLANS[0];
  const activePhotoService =
    PHOTO_EDITING_SERVICES.find((service) => service.id === selectedPhotoServiceId) ??
    PHOTO_EDITING_SERVICES[0];

  const triggerWhatsAppLaunch = (url: string) => {
    const anchor = launchAnchorRef.current;
    if (!anchor) return;
    anchor.href = url;
    anchor.click();
  };

  const beginCooldown = () => {
    setCooldownActive(true);
    window.setTimeout(() => setCooldownActive(false), SUBMISSION_COOLDOWN_MS);
  };

  const handleNazraSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (cooldownActive || nazraHoneypot.trim() !== '') return;

    const values: NazraFormValues = {
      planId: selectedNazraPlanId,
      studentName,
      fatherName,
      contactNumber: nazraPhone,
      location,
      website: nazraHoneypot,
    };

    const errors = validateNazraForm(values);
    setNazraErrors(errors);
    if (Object.keys(errors).length > 0) return;

    const message = buildNazraWhatsAppMessage(values);
    const whatsappUrl = buildWhatsAppUrl(message);

    setCopied(false);
    setPreparedBooking({
      categoryLabel: `Online Nazra Classes — ${activeNazraPlan.name}`,
      message,
      whatsappUrl,
    });
    beginCooldown();
    triggerWhatsAppLaunch(whatsappUrl);
  };

  const handlePhotoSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (cooldownActive || photoHoneypot.trim() !== '') return;

    const values: PhotoFormValues = {
      serviceId: selectedPhotoServiceId,
      clientName,
      contactNumber: photoPhone,
      extraDetails,
      website: photoHoneypot,
    };

    const errors = validatePhotoForm(values);
    setPhotoErrors(errors);
    if (Object.keys(errors).length > 0) return;

    const message = buildPhotoWhatsAppMessage(values);
    const whatsappUrl = buildWhatsAppUrl(message);

    setCopied(false);
    setPreparedBooking({
      categoryLabel: `Photo Editing — ${activePhotoService.name}`,
      message,
      whatsappUrl,
    });
    beginCooldown();
    triggerWhatsAppLaunch(whatsappUrl);
  };

  const handleCopyMessage = async () => {
    if (!preparedBooking) return;
    try {
      await navigator.clipboard.writeText(preparedBooking.message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleResetConfirmation = () => {
    setPreparedBooking(null);
    setCopied(false);
  };

  const handleTabSwitch = (category: BookingCategory) => {
    setPreparedBooking(null);
    setCopied(false);
    onCategoryChange(category);
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Safe hidden anchor to launch WhatsApp without window.open */}
      <a
        ref={launchAnchorRef}
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
      >
        Launch WhatsApp
      </a>

      {/* Header */}
      <header className="border-b border-line pb-8">
        <p className="text-sm font-medium text-sky-soft">Book Now</p>
        <h1 className="mt-2 font-display text-[clamp(2rem,3.5vw,3rem)] font-bold tracking-tight text-snow">
          Submit your booking details.
        </h1>
        <p className="mt-3 max-w-2xl text-base text-mist">
          Fill in the form below and submit. Your formatted request will open directly in WhatsApp ({WHATSAPP_DISPLAY}) — tap send once inside WhatsApp to confirm.
        </p>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left: Form Panel */}
        <section className="lg:col-span-8">
          {/* Category Segmented Tabs */}
          <div
            role="tablist"
            aria-label="Booking category"
            className="grid grid-cols-2 gap-1 rounded-lg border border-line bg-charcoal p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'nazra'}
              onClick={() => handleTabSwitch('nazra')}
              className={`min-h-[44px] rounded-md px-2.5 text-xs font-semibold whitespace-nowrap transition-colors duration-150 sm:px-4 sm:text-sm ${
                activeCategory === 'nazra'
                  ? 'bg-navy text-snow'
                  : 'text-mist hover:text-snow'
              }`}
            >
              Online Nazra Classes
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'photo'}
              onClick={() => handleTabSwitch('photo')}
              className={`min-h-[44px] rounded-md px-2.5 text-xs font-semibold whitespace-nowrap transition-colors duration-150 sm:px-4 sm:text-sm ${
                activeCategory === 'photo'
                  ? 'bg-navy text-snow'
                  : 'text-mist hover:text-snow'
              }`}
            >
              Photo Editing
            </button>
          </div>

          {preparedBooking ? (
            <div
              role="status"
              aria-live="polite"
              className="mt-6 rounded-lg border border-navy bg-charcoal p-6 sm:p-8"
            >
              <div className="flex items-start gap-3">
                <Check className="mt-0.5 h-6 w-6 shrink-0 text-wa" aria-hidden="true" />
                <div>
                  <h2 className="font-display text-2xl font-bold text-snow">
                    Booking ready for WhatsApp
                  </h2>
                  <p className="mt-1.5 text-sm text-mist">
                    {preparedBooking.categoryLabel} · If WhatsApp did not open automatically, click the button below and tap Send inside the chat.
                  </p>
                </div>
              </div>

              <pre className="mt-6 whitespace-pre-wrap rounded-md border border-line bg-obsidian p-4 font-sans text-sm leading-relaxed text-snow">
                {preparedBooking.message}
              </pre>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={preparedBooking.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-wa px-5 py-2.5 text-sm font-semibold text-snow transition-colors hover:bg-wa-hover"
                >
                  Open WhatsApp &amp; Send
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-line bg-charcoal-light px-4 py-2.5 text-sm font-medium text-snow transition-colors hover:border-sky-accent"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-sky-soft" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      Copy Message
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleResetConfirmation}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md px-3 py-2.5 text-sm font-medium text-mist transition-colors hover:text-snow"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Edit or New Booking
                </button>
              </div>
            </div>
          ) : activeCategory === 'nazra' ? (
            <form
              onSubmit={handleNazraSubmit}
              noValidate
              className="mt-6 space-y-5 rounded-lg border border-line bg-charcoal p-6 sm:p-8"
            >
              {/* Anti-spam honeypot */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="nazra-website">Leave empty</label>
                <input
                  id="nazra-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={nazraHoneypot}
                  onChange={(e) => setNazraHoneypot(e.target.value)}
                />
              </div>

              <div>
                <label htmlFor="nazra-plan" className="block text-sm font-semibold text-snow">
                  Select Class Option
                </label>
                <div className="relative mt-2">
                  <select
                    id="nazra-plan"
                    value={selectedNazraPlanId}
                    onChange={(e) => onNazraPlanChange(e.target.value as NazraOptionId)}
                    className="block min-h-[44px] w-full appearance-none rounded-md border border-line bg-obsidian py-2.5 pl-3.5 pr-10 text-sm text-snow focus:border-sky-accent focus:outline-none"
                  >
                    {NAZRA_PLANS.map((plan) => (
                      <option key={plan.id} value={plan.id}>
                        {plan.name} — {formatPkr(plan.monthlyFeePkr)}/mo
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mist"
                    aria-hidden="true"
                  />
                </div>
                {nazraErrors.planId && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-crimson-soft">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {nazraErrors.planId}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="student-name" className="block text-sm font-semibold text-snow">
                    Student Name
                  </label>
                  <input
                    id="student-name"
                    type="text"
                    required
                    maxLength={80}
                    autoComplete="name"
                    placeholder="Enter student full name"
                    value={studentName}
                    onChange={(e) => {
                      setStudentName(e.target.value);
                      if (nazraErrors.studentName) {
                        setNazraErrors((prev) => ({ ...prev, studentName: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(nazraErrors.studentName)}
                    className={`mt-2 block min-h-[44px] w-full rounded-md border bg-obsidian px-3.5 py-2.5 text-sm text-snow placeholder:text-mist/55 focus:border-sky-accent focus:outline-none ${
                      nazraErrors.studentName ? 'border-crimson-light' : 'border-line'
                    }`}
                  />
                  {nazraErrors.studentName && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-crimson-soft">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {nazraErrors.studentName}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="father-name" className="block text-sm font-semibold text-snow">
                    Father Name
                  </label>
                  <input
                    id="father-name"
                    type="text"
                    required
                    maxLength={80}
                    placeholder="Enter father full name"
                    value={fatherName}
                    onChange={(e) => {
                      setFatherName(e.target.value);
                      if (nazraErrors.fatherName) {
                        setNazraErrors((prev) => ({ ...prev, fatherName: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(nazraErrors.fatherName)}
                    className={`mt-2 block min-h-[44px] w-full rounded-md border bg-obsidian px-3.5 py-2.5 text-sm text-snow placeholder:text-mist/55 focus:border-sky-accent focus:outline-none ${
                      nazraErrors.fatherName ? 'border-crimson-light' : 'border-line'
                    }`}
                  />
                  {nazraErrors.fatherName && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-crimson-soft">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {nazraErrors.fatherName}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="nazra-phone" className="block text-sm font-semibold text-snow">
                    Contact Number
                  </label>
                  <input
                    id="nazra-phone"
                    type="tel"
                    inputMode="tel"
                    required
                    maxLength={16}
                    autoComplete="tel"
                    placeholder="e.g. 03001234567"
                    value={nazraPhone}
                    onChange={(e) => {
                      setNazraPhone(sanitizePhoneInput(e.target.value));
                      if (nazraErrors.contactNumber) {
                        setNazraErrors((prev) => ({ ...prev, contactNumber: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(nazraErrors.contactNumber)}
                    className={`mt-2 block min-h-[44px] w-full rounded-md border bg-obsidian px-3.5 py-2.5 text-sm tabular-nums text-snow placeholder:text-mist/55 focus:border-sky-accent focus:outline-none ${
                      nazraErrors.contactNumber ? 'border-crimson-light' : 'border-line'
                    }`}
                  />
                  {nazraErrors.contactNumber && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-crimson-soft">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {nazraErrors.contactNumber}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="student-location" className="block text-sm font-semibold text-snow">
                    City / Location
                  </label>
                  <input
                    id="student-location"
                    type="text"
                    required
                    maxLength={100}
                    autoComplete="address-level2"
                    placeholder="e.g. Lahore, Pakistan"
                    value={location}
                    onChange={(e) => {
                      setLocation(e.target.value);
                      if (nazraErrors.location) {
                        setNazraErrors((prev) => ({ ...prev, location: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(nazraErrors.location)}
                    className={`mt-2 block min-h-[44px] w-full rounded-md border bg-obsidian px-3.5 py-2.5 text-sm text-snow placeholder:text-mist/55 focus:border-sky-accent focus:outline-none ${
                      nazraErrors.location ? 'border-crimson-light' : 'border-line'
                    }`}
                  />
                  {nazraErrors.location && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-crimson-soft">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {nazraErrors.location}
                    </p>
                  )}
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={cooldownActive}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-crimson px-6 py-3 text-sm font-semibold text-snow transition-colors duration-150 hover:bg-crimson-light disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Confirm &amp; Send on WhatsApp
                </button>
              </div>
            </form>
          ) : (
            <form
              onSubmit={handlePhotoSubmit}
              noValidate
              className="mt-6 space-y-5 rounded-lg border border-line bg-charcoal p-6 sm:p-8"
            >
              {/* Anti-spam honeypot */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="photo-website">Leave empty</label>
                <input
                  id="photo-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={photoHoneypot}
                  onChange={(e) => setPhotoHoneypot(e.target.value)}
                />
              </div>

              <div>
                <label htmlFor="photo-service" className="block text-sm font-semibold text-snow">
                  Select Photo Editing Service
                </label>
                <div className="relative mt-2">
                  <select
                    id="photo-service"
                    value={selectedPhotoServiceId}
                    onChange={(e) => onPhotoServiceChange(e.target.value as PhotoServiceId)}
                    className="block min-h-[44px] w-full appearance-none rounded-md border border-line bg-obsidian py-2.5 pl-3.5 pr-10 text-sm text-snow focus:border-sky-accent focus:outline-none"
                  >
                    {PHOTO_EDITING_SERVICES.map((service) => (
                      <option key={service.id} value={service.id}>
                        {service.name} — {formatPkr(service.pricePerPhotoPkr)}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mist"
                    aria-hidden="true"
                  />
                </div>
                {photoErrors.serviceId && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-crimson-soft">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {photoErrors.serviceId}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="client-name" className="block text-sm font-semibold text-snow">
                    Client Name
                  </label>
                  <input
                    id="client-name"
                    type="text"
                    required
                    maxLength={80}
                    autoComplete="name"
                    placeholder="Enter your full name"
                    value={clientName}
                    onChange={(e) => {
                      setClientName(e.target.value);
                      if (photoErrors.clientName) {
                        setPhotoErrors((prev) => ({ ...prev, clientName: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(photoErrors.clientName)}
                    className={`mt-2 block min-h-[44px] w-full rounded-md border bg-obsidian px-3.5 py-2.5 text-sm text-snow placeholder:text-mist/55 focus:border-sky-accent focus:outline-none ${
                      photoErrors.clientName ? 'border-crimson-light' : 'border-line'
                    }`}
                  />
                  {photoErrors.clientName && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-crimson-soft">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {photoErrors.clientName}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="photo-phone" className="block text-sm font-semibold text-snow">
                    Contact Number
                  </label>
                  <input
                    id="photo-phone"
                    type="tel"
                    inputMode="tel"
                    required
                    maxLength={16}
                    autoComplete="tel"
                    placeholder="e.g. 03001234567"
                    value={photoPhone}
                    onChange={(e) => {
                      setPhotoPhone(sanitizePhoneInput(e.target.value));
                      if (photoErrors.contactNumber) {
                        setPhotoErrors((prev) => ({ ...prev, contactNumber: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(photoErrors.contactNumber)}
                    className={`mt-2 block min-h-[44px] w-full rounded-md border bg-obsidian px-3.5 py-2.5 text-sm tabular-nums text-snow placeholder:text-mist/55 focus:border-sky-accent focus:outline-none ${
                      photoErrors.contactNumber ? 'border-crimson-light' : 'border-line'
                    }`}
                  />
                  {photoErrors.contactNumber && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-crimson-soft">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {photoErrors.contactNumber}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <label htmlFor="extra-details" className="block text-sm font-semibold text-snow">
                    Extra Details <span className="font-normal text-mist">(Optional)</span>
                  </label>
                  <span className="text-xs tabular-nums text-mist">
                    {extraDetails.length}/600
                  </span>
                </div>
                <textarea
                  id="extra-details"
                  rows={4}
                  maxLength={600}
                  placeholder="Describe any additional edits, preferred background color, photo count, or specific instructions."
                  value={extraDetails}
                  onChange={(e) => {
                    setExtraDetails(e.target.value);
                    if (photoErrors.extraDetails) {
                      setPhotoErrors((prev) => ({ ...prev, extraDetails: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(photoErrors.extraDetails)}
                  className={`mt-2 block w-full rounded-md border bg-obsidian px-3.5 py-2.5 text-sm leading-relaxed text-snow placeholder:text-mist/55 focus:border-sky-accent focus:outline-none ${
                    photoErrors.extraDetails ? 'border-crimson-light' : 'border-line'
                  }`}
                />
                {photoErrors.extraDetails && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-crimson-soft">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {photoErrors.extraDetails}
                  </p>
                )}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={cooldownActive}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-crimson px-6 py-3 text-sm font-semibold text-snow transition-colors duration-150 hover:bg-crimson-light disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Submit &amp; Send on WhatsApp
                </button>
              </div>
            </form>
          )}
        </section>

        {/* Right: Clean Summary Sidebar */}
        <aside className="lg:col-span-4">
          <div className="rounded-lg border border-line bg-charcoal p-6">
            <p className="text-xs font-medium text-sky-soft">Selected Summary</p>

            {activeCategory === 'nazra' ? (
              <div className="mt-4 space-y-4">
                <div>
                  <h2 className="font-display text-xl font-bold text-snow">
                    {activeNazraPlan.name}
                  </h2>
                  <p className="mt-1 flex items-baseline gap-1.5 font-display text-2xl font-bold tabular-nums text-sky-soft">
                    <span>{formatPkr(activeNazraPlan.monthlyFeePkr)}</span>
                    <span className="font-sans text-sm font-normal text-mist">
                      / month
                    </span>
                  </p>
                </div>

                <dl className="space-y-3 border-t border-line pt-4 text-sm">
                  <div>
                    <dt className="text-xs text-mist">Class Days</dt>
                    <dd className="mt-0.5 font-medium text-snow">
                      {CLASS_SCHEDULE.teachingDaysShort}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-mist">Days Off</dt>
                    <dd className="mt-0.5 font-medium text-crimson-soft">
                      {CLASS_SCHEDULE.offDaysShort}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-mist">Timing</dt>
                    <dd className="mt-0.5 font-medium tabular-nums text-snow">
                      {CLASS_SCHEDULE.timing}
                    </dd>
                  </div>
                </dl>
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                <div>
                  <h2 className="font-display text-xl font-bold text-snow">
                    {activePhotoService.name}
                  </h2>
                  <p className="mt-1 flex items-baseline gap-1.5 font-display text-2xl font-bold tabular-nums text-sky-soft">
                    <span>{formatPkr(activePhotoService.pricePerPhotoPkr)}</span>
                    <span className="font-sans text-sm font-normal text-mist">
                      / photo
                    </span>
                  </p>
                </div>

                <p className="border-t border-line pt-4 text-sm leading-relaxed text-mist">
                  {activePhotoService.summary}
                </p>
                <p className="text-xs text-mist">
                  After submitting the form, you can attach your photos directly in the WhatsApp chat.
                </p>
              </div>
            )}

            <div className="mt-6 border-t border-line pt-4 text-xs leading-relaxed text-mist">
              No personal details are stored on this website. Your form goes directly to{' '}
              <span className="tabular-nums text-snow">{WHATSAPP_DISPLAY}</span> via encrypted WhatsApp link.
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
