export type PageId = 'home' | 'services' | 'book';

export type BookingCategory = 'nazra' | 'photo';

export type NazraOptionId = 'qaida' | 'quran' | 'qaida-to-quran';

export type PhotoServiceId =
  | 'background-change'
  | 'quality-enhancement'
  | 'photo-retouching'
  | 'object-removal';

export interface NazraPlan {
  id: NazraOptionId;
  code: string;
  name: string;
  monthlyFeePkr: number;
  summary: string;
  highlights: string[];
}

export interface PhotoEditingService {
  id: PhotoServiceId;
  code: string;
  name: string;
  pricePerPhotoPkr: number;
  summary: string;
}

export const BRAND_NAME = 'Haseeb Services';

export const WHATSAPP_DIGITS = '923127666298';
export const WHATSAPP_DISPLAY = '+92 312 7666 298';

export const IMAGES = {
  hero: '/src/assets/images/hero_haseeb_services_1797947535399.jpg',
  nazra: '/src/assets/images/service_nazra_classes_1797947536858.jpg',
  photoEditing: '/src/assets/images/service_photo_editing_1797947536983.jpg',
} as const;

export const CLASS_SCHEDULE = {
  teachingDays: ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday'],
  teachingDaysShort: 'Saturday – Wednesday',
  teachingDaysCount: '5 days a week',
  offDays: ['Thursday', 'Friday'],
  offDaysShort: 'Thursday & Friday',
  offDaysCount: '2 days off',
  timing: '9:00 PM – 11:00 PM',
  timeWindowNote: 'Evening live session (2 hours)',
} as const;

export const NAZRA_PLANS: readonly NazraPlan[] = [
  {
    id: 'qaida',
    code: '01',
    name: 'Qaida',
    monthlyFeePkr: 2000,
    summary: 'For students starting from the Arabic alphabet, letter recognition, and basic reading rules.',
    highlights: ['Alphabet & pronunciation basics', 'Joining letters & vowel rules', 'Dedicated foundation pace'],
  },
  {
    id: 'quran',
    code: '02',
    name: 'Quran',
    monthlyFeePkr: 4000,
    summary: 'For students who already know Qaida and want direct Nazra Quran recitation practice.',
    highlights: ['Fluent Nazra recitation', 'Correct stopping & elongation', 'Regular daily lesson review'],
  },
  {
    id: 'qaida-to-quran',
    code: '03',
    name: 'Qaida to Quran',
    monthlyFeePkr: 6000,
    summary: 'Complete guided path progressing smoothly from foundational Qaida into full Quran reading.',
    highlights: ['Full beginner-to-reader path', 'Continuous revision milestones', 'Structured transition to Quran'],
  },
] as const;

export const PHOTO_EDITING_SERVICES: readonly PhotoEditingService[] = [
  {
    id: 'background-change',
    code: '01',
    name: 'Background Change',
    pricePerPhotoPkr: 100,
    summary: 'Clean subject cutout with natural lighting integration onto a solid, studio, or custom background.',
  },
  {
    id: 'quality-enhancement',
    code: '02',
    name: 'Photo Quality Enhancement',
    pricePerPhotoPkr: 250,
    summary: 'Sharpness recovery, noise reduction, exposure balancing, and clarity boost for low-resolution images.',
  },
  {
    id: 'photo-retouching',
    code: '03',
    name: 'Photo Retouching',
    pricePerPhotoPkr: 150,
    summary: 'Balanced skin tones, blemish cleanup, and refined lighting while preserving a natural finish.',
  },
  {
    id: 'object-removal',
    code: '04',
    name: 'Object Removal',
    pricePerPhotoPkr: 50,
    summary: 'Seamless removal of unwanted people, text, shadows, or distracting background elements.',
  },
] as const;
