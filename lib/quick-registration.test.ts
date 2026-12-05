import assert from 'node:assert/strict';
import test from 'node:test';
import { quickAccessDecision, quickRegistrationConfigured } from './quick-registration';

test('repeat Quick registration gate stays disabled until database and mailbox are configured', () => {
  assert.equal(quickRegistrationConfigured({} as NodeJS.ProcessEnv), false);
  assert.equal(quickRegistrationConfigured({ POLITANGLE_DB_PATH: '/data/p.sqlite', SMTP_HOST: 'mail.example.test' } as unknown as NodeJS.ProcessEnv), false);
  assert.equal(quickRegistrationConfigured({ POLITANGLE_DB_PATH: '/data/p.sqlite', SMTP_HOST: 'mail.example.test', SMTP_USER: 'noreply@example.test', SMTP_PASSWORD: 'x' } as unknown as NodeJS.ProcessEnv), true);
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
