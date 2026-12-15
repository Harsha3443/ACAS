import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BOOKABLE_SERVICES,
  COMPANY_INFO,
  CORE_SERVICES,
  INITIAL_REVIEWS,
  PARTNER_BRANDS,
  TEAM_MEMBERS,
  WHY_CHOOSE_US,
  getBookableServiceBySlug,
} from './siteContent';

test('company legal and contact details are preserved accurately', () => {
  assert.equal(COMPANY_INFO.recNumber, '15747');
  assert.equal(COMPANY_INFO.abn, '75608566322');
  assert.equal(COMPANY_INFO.email, 'info@acasgreenenergy.com');
  assert.deepEqual(COMPANY_INFO.phones, ['0414 555 144', '0452 576 050']);
  assert.match(COMPANY_INFO.addressFull, /4\/16 Melverton Drive, Hallam, Victoria 3803/);
});

test('all 8 original core services and 4 why-choose-us pillars are present', () => {
  assert.equal(CORE_SERVICES.length, 8);
  assert.equal(WHY_CHOOSE_US.length, 4);
  assert.equal(TEAM_MEMBERS.length, 2);
  assert.equal(PARTNER_BRANDS.length, 18);
  assert.equal(INITIAL_REVIEWS.length, 10);
});

test('bookable service lookup resolves all 3 sitemap service pages', () => {
  assert.equal(BOOKABLE_SERVICES.length, 3);
  assert.equal(getBookableServiceBySlug('compliance-checks')?.priceAud, 300);
  assert.equal(getBookableServiceBySlug('compliance-checks')?.status, 'unavailable');
  assert.equal(getBookableServiceBySlug('switch-board-upgrade')?.priceAud, 150);
  assert.equal(getBookableServiceBySlug('switch-board-upgrade')?.status, 'available');
  assert.equal(getBookableServiceBySlug('electrical-layout-diagrams-and-drafting')?.priceAud, 150);
  assert.equal(getBookableServiceBySlug('non-existent'), undefined);
});
