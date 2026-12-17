import test from 'node:test';
import assert from 'node:assert/strict';
import { quoteEnquirySchema, reviewFormSchema } from './validation';

test('reviewFormSchema accepts valid 5-star review input', () => {
  const result = reviewFormSchema.safeParse({
    firstName: 'Sarah',
    lastName: 'Mitchell',
    rating: 5,
    comment: 'Prompt switchboard upgrade in Hallam with clear compliance certificate.',
  });
  assert.equal(result.success, true);
});

test('reviewFormSchema rejects missing name or out-of-range rating', () => {
  const result = reviewFormSchema.safeParse({
    firstName: '',
    lastName: 'Lee',
    rating: 0,
    comment: 'Ok',
  });
  assert.equal(result.success, false);
  if (!result.success) {
    const fields = result.error.issues.map((i) => i.path[0]);
    assert.ok(fields.includes('firstName'));
    assert.ok(fields.includes('rating'));
    assert.ok(fields.includes('comment'));
  }
});

test('quoteEnquirySchema accepts valid Victorian quote enquiry', () => {
  const result = quoteEnquirySchema.safeParse({
    fullName: 'Daniel Cooper',
    email: 'daniel.cooper@example.com.au',
    phone: '0412 345 678',
    suburb: 'Hallam VIC 3803',
    serviceInterest: ['Solar and Battery', 'Hot water Systems'],
    preferredDate: '2026-12-20',
    message: 'Looking for a 6.6kW solar and battery quote with Victorian rebate check.',
  });
  assert.equal(result.success, true);
});

test('quoteEnquirySchema rejects invalid email and short phone', () => {
  const result = quoteEnquirySchema.safeParse({
    fullName: 'D',
    email: 'not-an-email',
    phone: '123',
    suburb: '',
    serviceInterest: [],
    message: 'Hi',
  });
  assert.equal(result.success, false);
  if (!result.success) {
    const fields = result.error.issues.map((i) => i.path[0]);
    assert.ok(fields.includes('fullName'));
    assert.ok(fields.includes('email'));
    assert.ok(fields.includes('phone'));
    assert.ok(fields.includes('suburb'));
    assert.ok(fields.includes('message'));
    assert.ok(fields.includes('serviceInterest'));
  }
});
