import type { GatsbyConfig } from 'gatsby';

require('dotenv').config({
  path: `.env.public`
});

const config: GatsbyConfig = {
  siteMetadata: {
    siteUrl: `https://barbara-mauz.at`
  },
  // More easily incorporate content into your pages through automatic TypeScript type generation and better GraphQL IntelliSense.
  // If you use VSCode you can also use the GraphQL plugin
  // Learn more at: https://gatsby.dev/graphql-typegen
  graphqlTypegen: true,
  flags: {
    DEV_SSR: false
  },
  plugins: [
    `gatsby-plugin-cloudflare-pages`,
    {
      resolve: `gatsby-plugin-jaen`,
      options: {
        pylonUrl: 'https://services.netsnek.com/jaen/graphql',
        remote: {
          repository: 'netsnek/liba'
        },
        siteUrl: 'https://barbara-mauz.at',
        /**
         * German is the site's own language and stays unprefixed; the other
         * three are Carinthia's neighbours and Barbara's actual audience.
         * Adding a locale here is what makes gatsby-source-jaen emit the
         * prefixed page set — the site only has to read the locale back out
         * of the page context (see src/wrap-page-element.tsx).
         */
        i18n: {
          defaultLocale: 'de',
          locales: [
            { locale: 'de' },
            { locale: 'sl' },
            { locale: 'it' },
            { locale: 'en' }
          ]
        },
        /**
         * Set JAEN_MOCK_OIDC to sign in against jaen's local mock provider
         * instead of Zitadel:
         *
         *   node ../jaen/tests/support/mock-oidc.mjs        # in one terminal
         *   JAEN_MOCK_OIDC=1 yarn develop                   # in another
         *
         * and log in with admin / jaen. It exists so the CMS can be looked at
         * in its signed-in state without an account. The variable is read at
         * config time, so it can never reach a production build.
         */
        zitadelGql: process.env.JAEN_MOCK_OIDC
          ? {
              clientId: 'jaen-dev',
              authority:
                process.env.JAEN_MOCK_OIDC_URL || 'http://127.0.0.1:9099',
              redirectUri: 'http://localhost:8000',
              rolesClaim: 'roles'
            }
          : {
              organizationId: '278641258304378483',
              clientId: '268283382465631862@cms',
              authority: 'https://accounts.netsnek.com',
              redirectUri:
                process.env.NODE_ENV === 'production'
                  ? 'https://barbara-mauz.at'
                  : 'http://localhost:8000',
              /**
               * UNVERIFIED. netsnek.com, which shares this clientId and this
               * authority, uses 268283277977065078. The value here carries an
               * extra leading 2 and looks like a slip of the finger rather
               * than a second project. It is left as it was found, because a
               * wrong project id here is the difference between a CMS session
               * that carries roles and one that does not, and that is not a
               * thing to guess at. The same value sits in nadine-hauswirth's
               * config, so the slip predates both forks.
               */
              projectIds: ['2268283277977065078']
            },
        googleAnalytics: {
          trackingIds: ['G-M58K75M9PG']
        }
      }
    },
    {
      resolve: `gatsby-jaen-emailwerk`,
      options: {
        url: 'https://emailwerk.com/graphql'
      }
    }
  ]
};

export default config;
