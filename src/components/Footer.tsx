import { BRAND_NAME, WHATSAPP_DISPLAY, type PageId } from '../data/services';
import { getDirectWhatsAppUrl } from '../utils/booking';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-charcoal/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <p className="font-display text-base font-bold text-snow">{BRAND_NAME}</p>
          <p className="mt-1 text-sm text-mist">
            Online Nazra Classes · Photo Editing
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-sm text-mist">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className="whitespace-nowrap transition-colors hover:text-snow"
          >
            Home
          </a>
          <a
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('services');
            }}
            className="whitespace-nowrap transition-colors hover:text-snow"
          >
            Services
          </a>
          <a
            href="#book"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('book');
            }}
            className="whitespace-nowrap transition-colors hover:text-snow"
          >
            Book Now
          </a>
          <a
            href={getDirectWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap tabular-nums text-sky-soft transition-colors hover:text-snow"
          >
            {WHATSAPP_DISPLAY}
          </a>
        </nav>

        <p className="text-xs text-mist/80">© {year} {BRAND_NAME}</p>
      </div>
    </footer>
  );
}
