export type QuickAccessInput = {
  completedBefore: boolean;
  authenticated: boolean;
  registrationAvailable: boolean;
};

export function quickRegistrationConfigured(env: NodeJS.ProcessEnv = process.env) {
  // Registration needs the SQLite path and a mailbox for verification and password reset.
  return Boolean(env.POLITANGLE_DB_PATH && env.SMTP_HOST && env.SMTP_USER && env.SMTP_PASSWORD);
}

export function quickAccessDecision(input: QuickAccessInput) {
  return {
    completedBefore: input.completedBefore,
    authenticated: input.authenticated,
    registrationAvailable: input.registrationAvailable,
    repeatRegistrationRequired: input.completedBefore && !input.authenticated && input.registrationAvailable,
  };
}
