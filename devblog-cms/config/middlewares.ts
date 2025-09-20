export default [
  "strapi::logger",
  "strapi::errors",
  {
    name: 'strapi::security',
    config: {
      contentSecurityPolicy: {
        useDefaults: true,
        directives: {
          'connect-src': [
            "'self'",
            'https:',
            'http:',
            'ws:',
            'wss',
            'http://localhost:1337',
            'http://localhost:5173',
            'ws://localhost:1337',
            'ws://localhost:5173'
          ],
          'img-src': [
            "'self'", 
            'data:', 
            'blob:', 
            'http://localhost:1337'
          ],
          'media-src': [
            "'self'", 
            'data:', 
            'blob:', 
            'http://localhost:1337'
          ],
          'script-src': [
            "'self'",
            "'unsafe-inline'",
            'http:',
            'https:',
          ],
          'default-src': [
            "'self'",
            'https:',
            'http',
          ],
        },
      },
    },
  },
  "strapi::cors",
  "strapi::poweredBy",
  "strapi::query",
  "strapi::body",
  "strapi::session",
  "strapi::favicon",
  "strapi::public",
];
