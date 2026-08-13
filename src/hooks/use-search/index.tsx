export type { SearchIndex } from './types';

import { useMemo } from 'react';
import { TSearchResults } from '../../utils/search/types';
import useDocsSearch from './use-docs-search';
import TbBooks from '../../components/icons/tabler/TbBooks';
import TbApple from '../../components/icons/tabler/TbApple';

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

  const searchResult = useMemo(() => {
    return {
      docs: {
        title: 'Rezepte',
        sections: docsSearch.searchResults.filter(
          section =>
            !!section.to?.startsWith('/recipes/') ||
            !!section.results[0]?.to?.startsWith('/recipes/')
        ),
        icon: <TbBooks />
      },
      blog: {
        title: 'Blog',
        sections: docsSearch.searchResults.filter(
          section =>
            !!section.to?.startsWith('/docs/') ||
            !!section.results[0]?.to?.startsWith('/docs/')
        ),
        icon: <TbApple />
      }
    };
  }, [docsSearch]);

  const isLoading = docsSearch.isLoading;

  return {
    searchResult,
    isLoading
  };
};

export default useSearch;
