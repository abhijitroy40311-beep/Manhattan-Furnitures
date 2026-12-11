import test from 'node:test';
import assert from 'node:assert/strict';
import { CATALOG_PRODUCTS } from '../data/catalog';
import {
  buildWhatsAppUrl,
  filterCatalogProducts,
  getCustomizationWhatsAppMessage,
  getGeneralWhatsAppMessage,
  getProductWhatsAppMessage,
  isValidOptionalEmail,
  isValidPhoneNumber,
  validateContactForm,
  validateCustomizationForm,
} from './showroomLogic';

test('WhatsApp URLs target verified showroom number and encode messages safely', () => {
  const generalUrl = buildWhatsAppUrl(getGeneralWhatsAppMessage());
  assert.ok(generalUrl.startsWith('https://wa.me/919428101085?text='));
  assert.ok(decodeURIComponent(generalUrl).includes('Manhattan Furnitures'));

  const productUrl = buildWhatsAppUrl(
    getProductWhatsAppMessage('Sienna Leather Recliner Suite')
  );
  assert.ok(productUrl.startsWith('https://wa.me/919428101085?text='));
  assert.ok(decodeURIComponent(productUrl).includes('Sienna Leather Recliner Suite'));
  assert.ok(decodeURIComponent(productUrl).includes('price, available options'));
});

test('Customization WhatsApp message includes supplied preferences', () => {
  const defaultMsg = getCustomizationWhatsAppMessage();
  assert.ok(defaultMsg.includes('customized furniture for my home'));

  const detailedMsg = getCustomizationWhatsAppMessage({
    customerName: 'Aarav Patel',
    phone: '9825012345',
    category: 'Customizable Sofa',
    sizeRequirements: '9 ft x 7 ft L-shape',
    material: 'Fabric Upholstery',
    colour: 'Warm Ivory',
    message: 'Prefer firmer seating cushions',
  });
  assert.ok(detailedMsg.includes('Aarav Patel'));
  assert.ok(detailedMsg.includes('9 ft x 7 ft L-shape'));
  assert.ok(detailedMsg.includes('Warm Ivory'));
});

test('Catalogue filtering handles categories, case-insensitive search, and empty states', () => {
  const allProducts = filterCatalogProducts(CATALOG_PRODUCTS, 'all', '');
  assert.equal(allProducts.length, CATALOG_PRODUCTS.length);

  const recliners = filterCatalogProducts(CATALOG_PRODUCTS, 'leather-recliners', '');
  assert.ok(recliners.length >= 2);
  assert.ok(recliners.every((p) => p.category === 'leather-recliners'));

  const diningSearch = filterCatalogProducts(CATALOG_PRODUCTS, 'all', 'DINING');
  assert.ok(diningSearch.some((p) => p.slug === 'verona-contemporary-dining-table-set'));
  assert.ok(diningSearch.some((p) => p.slug === 'atelier-six-seater-dining-ensemble'));

  const veronaSearch = filterCatalogProducts(CATALOG_PRODUCTS, 'all', 'verona');
  assert.equal(veronaSearch.length, 1);
  assert.equal(veronaSearch[0].category, 'dining-tables');

  const noResults = filterCatalogProducts(CATALOG_PRODUCTS, 'beds', 'nonexistent-xyz');
  assert.equal(noResults.length, 0);
});

test('Phone and optional email validators reject malformed inputs', () => {
  assert.equal(isValidPhoneNumber('+91 94281 01085'), true);
  assert.equal(isValidPhoneNumber('9825012345'), true);
  assert.equal(isValidPhoneNumber('12345'), false);

  assert.equal(isValidOptionalEmail(''), true);
  assert.equal(isValidOptionalEmail('guest@example.com'), true);
  assert.equal(isValidOptionalEmail('not-an-email'), false);
});

test('Contact form validator catches empty fields and accepts valid submissions', () => {
  const invalidErrors = validateContactForm({
    fullName: '',
    phone: '123',
    email: 'bad@email',
    interest: '',
    message: 'short',
  });
  assert.ok(invalidErrors.fullName);
  assert.ok(invalidErrors.phone);
  assert.ok(invalidErrors.email);
  assert.ok(invalidErrors.interest);
  assert.ok(invalidErrors.message);

  const validErrors = validateContactForm({
    fullName: 'Meera Shah',
    phone: '+91 98250 11223',
    email: '',
    interest: 'Dining Tables',
    message: 'Looking for an 8-seater dining table for our home in Satellite.',
  });
  assert.deepEqual(validErrors, {});
});

test('Customization form validator catches missing required fields and passes valid briefs', () => {
  const invalidErrors = validateCustomizationForm({
    customerName: 'A',
    phone: '',
    category: '',
    material: '',
    colour: '',
    sizeRequirements: '',
    message: '',
  });
  assert.ok(invalidErrors.customerName);
  assert.ok(invalidErrors.phone);
  assert.ok(invalidErrors.category);
  assert.ok(invalidErrors.sizeRequirements);

  const validErrors = validateCustomizationForm({
    customerName: 'Rohan Desai',
    phone: '9825098250',
    category: 'Customizable Sofa',
    material: 'Fabric Upholstery',
    colour: 'Warm Taupe',
    sizeRequirements: '10 ft living room wall',
    message: '',
  });
  assert.deepEqual(validErrors, {});
});
