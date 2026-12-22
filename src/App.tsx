import { useEffect, useState } from 'react';
import { BookNowPage } from './components/BookNowPage';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { Navbar } from './components/Navbar';
import { ServicesPage } from './components/ServicesPage';
import { WhatsAppFab } from './components/WhatsAppFab';
import type {
  BookingCategory,
  NazraOptionId,
  PageId,
  PhotoServiceId,
} from './data/services';

function readHashPage(): PageId {
  const hash = window.location.hash.replace(/^#/, '').toLowerCase();
  if (hash === 'services' || hash === 'book' || hash === 'home') {
    return hash;
  }
  return 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() => readHashPage());
  const [bookingCategory, setBookingCategory] = useState<BookingCategory>('nazra');
  const [selectedNazraPlanId, setSelectedNazraPlanId] = useState<NazraOptionId>('qaida');
  const [selectedPhotoServiceId, setSelectedPhotoServiceId] =
    useState<PhotoServiceId>('background-change');

  useEffect(() => {
    const handleHashChange = () => {
      setActivePage(readHashPage());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (page: PageId) => {
    if (window.location.hash !== `#${page}`) {
      window.location.hash = page;
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleStartBooking = (category: BookingCategory) => {
    setBookingCategory(category);
    navigate('book');
  };

  const handleSelectNazraPlan = (planId: NazraOptionId) => {
    setSelectedNazraPlanId(planId);
    setBookingCategory('nazra');
    navigate('book');
  };

  const handleSelectPhotoService = (serviceId: PhotoServiceId) => {
    setSelectedPhotoServiceId(serviceId);
    setBookingCategory('photo');
    navigate('book');
  };

  return (
    <div className="flex min-h-screen flex-col bg-obsidian text-snow">
      <Navbar activePage={activePage} onNavigate={navigate} />

      <div className="flex-1">
        {activePage === 'home' && (
          <HomePage onNavigate={navigate} onStartBooking={handleStartBooking} />
        )}

        {activePage === 'services' && (
          <ServicesPage
            onSelectNazraPlan={handleSelectNazraPlan}
            onSelectPhotoService={handleSelectPhotoService}
          />
        )}

        {activePage === 'book' && (
          <BookNowPage
            activeCategory={bookingCategory}
            selectedNazraPlanId={selectedNazraPlanId}
            selectedPhotoServiceId={selectedPhotoServiceId}
            onCategoryChange={setBookingCategory}
            onNazraPlanChange={setSelectedNazraPlanId}
            onPhotoServiceChange={setSelectedPhotoServiceId}
          />
        )}
      </div>

      <Footer onNavigate={navigate} />
      <WhatsAppFab />
    </div>
  );
}
