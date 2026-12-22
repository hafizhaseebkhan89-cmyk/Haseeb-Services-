import { ArrowRight, CalendarDays, Clock, CalendarOff } from 'lucide-react';
import {
  CLASS_SCHEDULE,
  NAZRA_PLANS,
  PHOTO_EDITING_SERVICES,
  type NazraOptionId,
  type PhotoServiceId,
} from '../data/services';
import { formatPkr } from '../utils/booking';

interface ServicesPageProps {
  onSelectNazraPlan: (planId: NazraOptionId) => void;
  onSelectPhotoService: (serviceId: PhotoServiceId) => void;
}

export function ServicesPage({
  onSelectNazraPlan,
  onSelectPhotoService,
}: ServicesPageProps) {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Page Header */}
      <header className="border-b border-line pb-8">
        <p className="text-sm font-medium text-sky-soft">Services &amp; Pricing</p>
        <h1 className="mt-2 font-display text-[clamp(2rem,3.5vw,3rem)] font-bold tracking-tight text-snow">
          Transparent PKR rates, no hidden fees.
        </h1>
        <p className="mt-3 max-w-2xl text-base text-mist">
          Review the three Online Nazra tracks and four Photo Editing options below, then tap any button to pre-fill your booking form.
        </p>
      </header>

      {/* Section 01: Online Nazra Classes */}
      <section aria-labelledby="nazra-heading" className="py-12 lg:py-16">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 id="nazra-heading" className="font-display text-2xl font-bold text-snow sm:text-3xl">
            01. Online Nazra Classes
          </h2>
          <p className="text-sm text-mist">Monthly fees in PKR · 3 separate options</p>
        </div>

        {/* 3 Distinct Options */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {NAZRA_PLANS.map((plan) => (
            <article
              key={plan.id}
              className="flex h-full flex-col rounded-lg border border-line bg-charcoal p-6 transition-colors hover:border-sky-accent/60"
            >
              <p className="text-xs font-medium text-sky-soft">Option {plan.code}</p>
              <h3 className="mt-2 font-display text-2xl font-bold text-snow">
                {plan.name}
              </h3>

              <div className="mt-4 flex items-baseline gap-1.5 border-y border-line py-4">
                <span className="font-display text-3xl font-bold tabular-nums text-snow">
                  {formatPkr(plan.monthlyFeePkr)}
                </span>
                <span className="text-sm text-mist">/ month</span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-mist">
                {plan.summary}
              </p>

              <ul className="mt-5 space-y-2 text-sm text-snow/90">
                {plan.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-accent" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-7">
                <button
                  type="button"
                  onClick={() => onSelectNazraPlan(plan.id)}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-crimson px-4 py-2.5 text-sm font-semibold text-snow transition-colors duration-150 hover:bg-crimson-light"
                >
                  Book {plan.name}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Dedicated Schedule Panel */}
        <div className="mt-8 grid grid-cols-1 gap-6 rounded-lg border border-navy bg-navy-deep/45 p-6 md:grid-cols-3">
          <div className="flex items-start gap-3.5">
            <CalendarDays className="mt-0.5 h-5 w-5 shrink-0 text-sky-accent" aria-hidden="true" />
            <div>
              <p className="text-xs font-medium text-sky-soft">Class Days</p>
              <p className="mt-1 font-display text-lg font-semibold text-snow">
                {CLASS_SCHEDULE.teachingDaysShort}
              </p>
              <p className="mt-0.5 text-sm text-mist">{CLASS_SCHEDULE.teachingDaysCount}</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <CalendarOff className="mt-0.5 h-5 w-5 shrink-0 text-crimson-soft" aria-hidden="true" />
            <div>
              <p className="text-xs font-medium text-crimson-soft">Weekly Off</p>
              <p className="mt-1 font-display text-lg font-semibold text-snow">
                {CLASS_SCHEDULE.offDaysShort}
              </p>
              <p className="mt-0.5 text-sm text-mist">{CLASS_SCHEDULE.offDaysCount}</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-sky-accent" aria-hidden="true" />
            <div>
              <p className="text-xs font-medium text-sky-soft">Daily Timing</p>
              <p className="mt-1 font-display text-lg font-semibold tabular-nums text-snow">
                {CLASS_SCHEDULE.timing}
              </p>
              <p className="mt-0.5 text-sm text-mist">{CLASS_SCHEDULE.timeWindowNote}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 02: Photo Editing Services */}
      <section aria-labelledby="photo-heading" className="border-t border-line py-12 lg:py-16">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 id="photo-heading" className="font-display text-2xl font-bold text-snow sm:text-3xl">
            02. Photo Editing Services
          </h2>
          <p className="text-sm text-mist">Per-photo rates in PKR · Custom instructions supported</p>
        </div>

        <div className="mt-8 divide-y divide-line overflow-hidden rounded-lg border border-line bg-charcoal">
          {PHOTO_EDITING_SERVICES.map((service) => (
            <div
              key={service.id}
              className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="max-w-xl">
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-sm font-semibold tabular-nums text-sky-soft">
                    {service.code}.
                  </span>
                  <h3 className="font-display text-xl font-bold text-snow">
                    {service.name}
                  </h3>
                </div>
                <p className="mt-2 pl-7 text-sm leading-relaxed text-mist">
                  {service.summary}
                </p>
              </div>

              <div className="flex items-center justify-between gap-6 pl-7 sm:shrink-0 sm:justify-end sm:pl-0">
                <div className="text-left sm:text-right">
                  <p className="font-display text-2xl font-bold tabular-nums text-snow">
                    {formatPkr(service.pricePerPhotoPkr)}
                  </p>
                  <p className="text-xs text-mist">per photo</p>
                </div>

                <button
                  type="button"
                  aria-label={`Select ${service.name}`}
                  onClick={() => onSelectPhotoService(service.id)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-navy px-4 py-2 text-sm font-semibold text-snow whitespace-nowrap transition-colors duration-150 hover:bg-crimson"
                >
                  Select
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
