import { authMailConfigured } from './host-auth';
export type QuickAccessInput = {
  completedBefore: boolean;
  authenticated: boolean;
  registrationAvailable: boolean;
};

export function quickRegistrationConfigured(env: NodeJS.ProcessEnv = process.env) {
  return authMailConfigured(env);
}

export function quickAccessDecision(input: QuickAccessInput) {
  return {
    completedBefore: input.completedBefore,
    authenticated: input.authenticated,
    registrationAvailable: input.registrationAvailable,
    repeatRegistrationRequired: input.completedBefore && !input.authenticated && input.registrationAvailable,
  };
}
