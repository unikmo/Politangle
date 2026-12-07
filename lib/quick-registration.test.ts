import assert from 'node:assert/strict';
import test from 'node:test';
import { quickAccessDecision, quickRegistrationConfigured } from './quick-registration';

test('repeat registration needs Host Europe storage, origin and mail', () => {
  const valid={NODE_ENV:'test' as const,POLITANGLE_DATA_DIR:'/home/account/private',POLITANGLE_ORIGIN:'https://example.test',CONTACT_SMTP_HOST:'mail.example.test',CONTACT_SMTP_USER:'team@example.test',CONTACT_SMTP_PASSWORD:'test-only'};
  assert.equal(quickRegistrationConfigured({NODE_ENV:'test'}),false);
  assert.equal(quickRegistrationConfigured({...valid,CONTACT_SMTP_PASSWORD:''}),false);
  assert.equal(quickRegistrationConfigured(valid),true);
});

test('first anonymous Quick is allowed when registration is configured', () => {
  assert.deepEqual(quickAccessDecision({
    completedBefore: false,
    authenticated: false,
    registrationAvailable: true,
  }), {
    completedBefore: false,
    authenticated: false,
    registrationAvailable: true,
    repeatRegistrationRequired: false,
  });
});

test('second anonymous Quick requires registration when registration is configured', () => {
  assert.equal(quickAccessDecision({
    completedBefore: true,
    authenticated: false,
    registrationAvailable: true,
  }).repeatRegistrationRequired, true);
});

test('signed-in users can repeat Quick', () => {
  assert.equal(quickAccessDecision({
    completedBefore: true,
    authenticated: true,
    registrationAvailable: true,
  }).repeatRegistrationRequired, false);
});

test('misconfigured registration never strands a user behind an unusable gate', () => {
  assert.equal(quickAccessDecision({
    completedBefore: true,
    authenticated: false,
    registrationAvailable: false,
  }).repeatRegistrationRequired, false);
});
