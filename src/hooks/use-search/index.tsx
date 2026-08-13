export type { SearchIndex } from './types';

import { useMemo } from 'react';
import { useIntl } from 'react-intl';
import { TSearchResults } from '../../utils/search/types';
import useDocsSearch from './use-docs-search';
import TbBooks from '../../components/icons/tabler/TbBooks';
import TbApple from '../../components/icons/tabler/TbApple';
import { usePageLocale } from '../../contexts/locale';
import { stripLocalePrefix } from '../../utils/navigation';

/**
 * The docs half is the whole hook now. `use-social-search` went with the
 * social client, and its results were already spread into a commented-out
 * `...socialSearch.searchResults`, so nothing that renders lost a section:
 * the two chapters below are both fed by the page index.
 */
const useSearch = (
  query?: string
): {
  searchResult: TSearchResults;
  isLoading: boolean;
} => {
  const docsSearch = useDocsSearch(query || '');
  const intl = useIntl();
  const { prefix } = usePageLocale();

  const searchResult = useMemo(() => {
    // A hit on a prefixed locale carries its prefix in the path
    // (`/sl/recipes/…`), so the prefix has to come off before the two chapters
    // can recognise it. Without this, every result on every non-German page
    // falls into neither chapter and the search renders empty while finding
    // things.
    const isUnder = (root: string) => (section: {
      to?: string;
      results: Array<{ to?: string }>;
    }) => {
      const paths = [section.to, section.results[0]?.to];

      return paths.some(
        path => !!path && stripLocalePrefix(path, prefix).startsWith(root)
      );
    };

    return {
      docs: {
        title: intl.formatMessage({
          id: 'NavRecipes',
          defaultMessage: 'Rezepte'
        }),
        sections: docsSearch.searchResults.filter(isUnder('/recipes/')),
        icon: <TbBooks />
      },
      blog: {
        title: intl.formatMessage({ id: 'NavBlog', defaultMessage: 'Blog' }),
        sections: docsSearch.searchResults.filter(isUnder('/docs/')),
        icon: <TbApple />
      }
    };
  }, [docsSearch, intl, prefix]);

  const isLoading = docsSearch.isLoading;

  return {
    searchResult,
    isLoading
  };
};

export default useSearch;
