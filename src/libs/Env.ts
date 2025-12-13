import { createEnv } from '@t3-oss/env-nextjs';
import * as z from 'zod';

export const Env = createEnv({
  server: {
    BASE_API_URL: z.string('BASE_API_URL is required'),
    API_URL_POSTFIX: z.string('API_URL_POSTFIX is required'),
    API_VERSION: z.string('API_VERSION is required'),
  },
  client: {
    NEXT_PUBLIC_APP_URL: z.string().optional(),
  },
  shared: {
    NODE_ENV: z.enum(['test', 'development', 'production']).optional(),
  },
  // You need to destructure all the keys manually
  runtimeEnv: {
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
    BASE_API_URL: process.env.BASE_API_URL,
    API_URL_POSTFIX: process.env.API_URL_POSTFIX,
    API_VERSION: process.env.API_VERSION,
    NODE_ENV: process.env.NODE_ENV,
  },
});
