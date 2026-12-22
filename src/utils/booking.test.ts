import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildNazraWhatsAppMessage,
  buildPhotoWhatsAppMessage,
  buildWhatsAppUrl,
  formatPkr,
  isValidPhoneNumber,
  sanitizePhoneInput,
  sanitizeText,
  validateNazraForm,
  validatePhotoForm,
} from './booking';

test('formatPkr formats amounts with commas and PKR prefix', () => {
  assert.equal(formatPkr(2000), 'PKR 2,000');
  assert.equal(formatPkr(4000), 'PKR 4,000');
  assert.equal(formatPkr(6000), 'PKR 6,000');
  assert.equal(formatPkr(250), 'PKR 250');
  assert.equal(formatPkr(50), 'PKR 50');
});

test('sanitizeText removes angle brackets, control chars, and extra spaces', () => {
  assert.equal(sanitizeText('  <script>Ali</script>  Ahmed\u0007  ', 80), 'scriptAli/script Ahmed');
  assert.equal(sanitizeText('Line 1\r\n\r\n\r\nLine 2', 100, true), 'Line 1\n\nLine 2');
  assert.equal(sanitizeText('abcdefghij', 5), 'abcde');
});

test('sanitizePhoneInput and isValidPhoneNumber validate real numbers', () => {
  assert.equal(sanitizePhoneInput('+92 312-7666 298'), '+923127666298');
  assert.equal(sanitizePhoneInput('0300 1234567'), '03001234567');
  assert.equal(isValidPhoneNumber('03001234567'), true);
  assert.equal(isValidPhoneNumber('+923127666298'), true);
  assert.equal(isValidPhoneNumber('12345'), false);
  assert.equal(isValidPhoneNumber('abc'), false);
});

test('validateNazraForm rejects empty/invalid inputs and accepts valid data', () => {
  const emptyErrors = validateNazraForm({
    planId: 'qaida',
    studentName: '',
    fatherName: '',
    contactNumber: '123',
    location: '',
  });
  assert.ok(emptyErrors.studentName);
  assert.ok(emptyErrors.fatherName);
  assert.ok(emptyErrors.contactNumber);
  assert.ok(emptyErrors.location);

  const validErrors = validateNazraForm({
    planId: 'qaida-to-quran',
    studentName: 'Usman Tariq',
    fatherName: 'Tariq Mahmood',
    contactNumber: '0300 4567890',
    location: 'Lahore',
  });
  assert.deepEqual(validErrors, {});
});

test('validatePhotoForm validates required fields and extraDetails length', () => {
  const invalidErrors = validatePhotoForm({
    serviceId: 'quality-enhancement',
    clientName: '1234',
    contactNumber: '',
    extraDetails: 'a'.repeat(601),
  });
  assert.ok(invalidErrors.clientName);
  assert.ok(invalidErrors.contactNumber);
  assert.ok(invalidErrors.extraDetails);

  const validErrors = validatePhotoForm({
    serviceId: 'object-removal',
    clientName: 'Haseeb Khan',
    contactNumber: '+923127666298',
    extraDetails: 'Please remove the pole on the left side.',
  });
  assert.deepEqual(validErrors, {});
});

test('buildNazraWhatsAppMessage includes selected plan fee, schedule, and student details', () => {
  const message = buildNazraWhatsAppMessage({
    planId: 'quran',
    studentName: 'Bilal Ahmed',
    fatherName: 'Ahmed Raza',
    contactNumber: '03001234567',
    location: 'Karachi',
  });
  assert.match(message, /Category: Quran/);
  assert.match(message, /Monthly Fee: PKR 4,000/);
  assert.match(message, /Saturday – Wednesday/);
  assert.match(message, /9:00 PM – 11:00 PM/);
  assert.match(message, /Thursday & Friday/);
  assert.match(message, /Student Name: Bilal Ahmed/);
  assert.match(message, /Father Name: Ahmed Raza/);
  assert.match(message, /Location: Karachi/);
});

test('buildPhotoWhatsAppMessage includes service rate and optional notes', () => {
  const withoutNotes = buildPhotoWhatsAppMessage({
    serviceId: 'background-change',
    clientName: 'Zainab Ali',
    contactNumber: '03119876543',
    extraDetails: '',
  });
  assert.match(withoutNotes, /Service: Background Change/);
  assert.match(withoutNotes, /Rate: PKR 100 per photo/);
  assert.doesNotMatch(withoutNotes, /Extra Details:/);

  const withNotes = buildPhotoWhatsAppMessage({
    serviceId: 'photo-retouching',
    clientName: 'Zainab Ali',
    contactNumber: '03119876543',
    extraDetails: 'Keep lighting natural.',
  });
  assert.match(withNotes, /Service: Photo Retouching/);
  assert.match(withNotes, /Rate: PKR 150 per photo/);
  assert.match(withNotes, /Extra Details: Keep lighting natural\./);
});

test('buildWhatsAppUrl targets exact WhatsApp number and encodes message safely', () => {
  const url = buildWhatsAppUrl('Hello <User> & Team');
  assert.ok(url.startsWith('https://wa.me/923127666298?text='));
  assert.equal(url.includes('<'), false);
  assert.equal(url.includes(' '), false);
  assert.equal(buildWhatsAppUrl(), 'https://wa.me/923127666298');
});
