
import type { Core } from '@strapi/strapi';

type MiddlewareConfig = {
  env: (key: string, defaultValue?: string) => string;
};

export default ({ env }: MiddlewareConfig) => {
  const config: Core.Config.Middlewares = [
    'strapi::logger',
    'strapi::errors',
    'strapi::security',
    {
      name: 'strapi::cors',
      config: {
        origin: env(
          'CORS_ORIGINS',
          'http://smonstol1520:3000,http://localhost:3000'
        )
          .split(',')
          .map((origin) => origin.trim())
          .filter(Boolean),
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
        headers: ['Content-Type', 'Authorization', 'Origin', 'Accept'],
        keepHeadersOnError: true,
      },
    },
    'strapi::poweredBy',
    'strapi::query',
    'strapi::body',
    'strapi::session',
    'strapi::favicon',
    'strapi::public',
  ];

  return config;
};
