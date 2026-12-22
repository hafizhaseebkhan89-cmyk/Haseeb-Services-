import { ArrowRight } from 'lucide-react';
import {
  CLASS_SCHEDULE,
  IMAGES,
  NAZRA_PLANS,
  PHOTO_EDITING_SERVICES,
  WHATSAPP_DISPLAY,
  type BookingCategory,
  type PageId,
} from '../data/services';
import { formatPkr } from '../utils/booking';
import { MediaFrame } from './MediaFrame';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onStartBooking: (category: BookingCategory) => void;
}

export function HomePage({ onNavigate, onStartBooking }: HomePageProps) {
  const lowestNazra = Math.min(...NAZRA_PLANS.map((plan) => plan.monthlyFeePkr));
  const lowestPhoto = Math.min(...PHOTO_EDITING_SERVICES.map((service) => service.pricePerPhotoPkr));

  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      {/* Hero Section: concise, direct, single dominant focal anchor */}
      <section className="grid grid-cols-1 items-stretch gap-8 py-12 lg:grid-cols-12 lg:gap-12 lg:py-20">
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="text-sm font-medium text-sky-soft">
            Online Nazra Classes · Photo Editing
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-snow">
            Focused learning and precise photo editing.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-mist">
            Structured evening Qaida and Quran classes alongside clean, reliable photo editing — priced in PKR and booked directly on WhatsApp.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => onNavigate('book')}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-crimson px-6 py-2.5 text-sm font-semibold text-snow whitespace-nowrap transition-colors duration-150 hover:bg-crimson-light"
            >
              Book Now
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex min-h-[44px] items-center text-sm font-semibold text-sky-soft underline decoration-sky-accent/50 underline-offset-4 whitespace-nowrap transition-colors hover:text-snow hover:decoration-snow"
            >
              View Services &amp; Rates
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <MediaFrame
            src={IMAGES.hero}
            alt="Quiet wooden book stand beside a dark studio monitor desk representing Online Nazra Classes and Photo Editing"
            fallbackLabel="Haseeb Services — Online Nazra & Photo Editing"
            className="aspect-[16/10] w-full rounded-lg border border-line lg:aspect-auto lg:h-full lg:min-h-[380px]"
          />
        </div>
      </section>

      {/* Schedule & Booking Facts Strip (full width, clean hairline layout) */}
      <section
        aria-label="Schedule and booking summary"
        className="grid grid-cols-2 gap-6 border-y border-line py-7 lg:grid-cols-4"
      >
        <div>
          <p className="text-xs font-medium text-mist">Class Days</p>
          <p className="mt-1.5 font-display text-lg font-semibold text-snow">
            {CLASS_SCHEDULE.teachingDaysShort}
          </p>
        </div>
        <div>
          <p className="text-xs font-medium text-mist">Weekly Off</p>
          <p className="mt-1.5 font-display text-lg font-semibold text-crimson-soft">
            {CLASS_SCHEDULE.offDaysShort}
          </p>
        </div>
        <div>
          <p className="text-xs font-medium text-mist">Class Timing</p>
          <p className="mt-1.5 font-display text-lg font-semibold tabular-nums text-snow">
            {CLASS_SCHEDULE.timing}
          </p>
        </div>
        <div>
          <p className="text-xs font-medium text-mist">WhatsApp Booking</p>
          <p className="mt-1.5 font-display text-lg font-semibold tabular-nums text-sky-soft">
            {WHATSAPP_DISPLAY}
          </p>
        </div>
      </section>

      {/* Two Core Services Overview (brief & uncluttered) */}
      <section className="py-16 lg:py-20">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-snow sm:text-3xl">
              Core Services
            </h2>
            <p className="mt-2 text-sm text-mist">
              Choose a category to inspect full rates and book your slot.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="self-start text-sm font-semibold text-sky-soft transition-colors hover:text-snow sm:self-auto"
          >
            All rates →
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {/* Online Nazra Classes */}
          <article className="flex h-full flex-col overflow-hidden rounded-lg border border-line bg-charcoal">
            <MediaFrame
              src={IMAGES.nazra}
              alt="Open Arabic manuscript book resting on a carved dark wooden stand"
              fallbackLabel="Online Nazra Classes"
              className="aspect-[16/10] w-full border-b border-line"
            />
            <div className="flex flex-1 flex-col p-6">
              <p className="text-xs font-medium text-sky-soft">
                Qaida · Quran · Qaida to Quran
              </p>
              <h3 className="mt-2 font-display text-xl font-bold text-snow">
                01. Online Nazra Classes
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-mist">
                Three separate monthly tracks tailored to the student’s current reading stage, held five evenings a week.
              </p>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-5">
                <p className="text-sm text-mist">
                  From <span className="font-semibold tabular-nums text-snow">{formatPkr(lowestNazra)}</span> / month
                </p>
                <button
                  type="button"
                  onClick={() => onStartBooking('nazra')}
                  className="rounded-md bg-navy px-4 py-2 text-sm font-semibold text-snow whitespace-nowrap transition-colors hover:bg-navy-deep hover:text-sky-soft"
                >
                  Enroll Now
                </button>
              </div>
            </div>
          </article>

          {/* Photo Editing */}
          <article className="flex h-full flex-col overflow-hidden rounded-lg border border-line bg-charcoal">
            <MediaFrame
              src={IMAGES.photoEditing}
              alt="Dark studio desk with color-calibrated monitor and digital retouching tablet"
              fallbackLabel="Photo Editing Services"
              className="aspect-[16/10] w-full border-b border-line"
            />
            <div className="flex flex-1 flex-col p-6">
              <p className="text-xs font-medium text-crimson-soft">
                Background · Quality · Retouching · Object Removal
              </p>
              <h3 className="mt-2 font-display text-xl font-bold text-snow">
                02. Photo Editing
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-mist">
                Clean, accurate per-photo editing for personal or business images with direct requirement sharing over WhatsApp.
              </p>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-5">
                <p className="text-sm text-mist">
                  From <span className="font-semibold tabular-nums text-snow">{formatPkr(lowestPhoto)}</span> / photo
                </p>
                <button
                  type="button"
                  onClick={() => onStartBooking('photo')}
                  className="rounded-md bg-navy px-4 py-2 text-sm font-semibold text-snow whitespace-nowrap transition-colors hover:bg-navy-deep hover:text-sky-soft"
                >
                  Order Edit
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
