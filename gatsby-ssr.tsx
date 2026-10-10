import type { GatsbySSR } from 'gatsby';
import type { ReactNode } from 'react';

import './src/styles/global.css';

/**
 * Keys of the head entries gatsby-plugin-google-gtag writes into every page.
 *
 * gatsby-plugin-jaen 1.x registers that plugin for every site, whether a
 * measurement id is configured or not. Without one it still writes a
 * preconnect and a dns-prefetch to www.googletagmanager.com and
 * `<script async src="https://www.googletagmanager.com/gtag/js?id=">`, so
 * every visit would still call Google before any consent. This site has no
 * analytics property, so the entries are taken out of the HTML here.
 */
const GTAG_KEYS = new Set([
  'preconnect-google-gtag',
  'dns-prefetch-google-gtag',
  'gatsby-plugin-google-gtag',
  'gatsby-plugin-google-gtag-config'
]);

const isGtagEntry = (component: ReactNode): boolean =>
  typeof component === 'object' &&
  component !== null &&
  'key' in component &&
  GTAG_KEYS.has(String(component.key));

export const onPreRenderHTML: GatsbySSR['onPreRenderHTML'] = ({
  getHeadComponents,
  replaceHeadComponents,
  getPostBodyComponents,
  replacePostBodyComponents
}) => {
  replaceHeadComponents(
    getHeadComponents().filter(component => !isGtagEntry(component))
  );
  replacePostBodyComponents(
    getPostBodyComponents().filter(component => !isGtagEntry(component))
  );
};
