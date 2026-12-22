import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
  APP_NAME: { public: true, static: true },
});
