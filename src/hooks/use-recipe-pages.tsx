import {useJaenPageIndex, usePageContext} from 'jaen'
import {useMemo} from 'react'

import {usePageLocale} from '../contexts/locale'

/**
 * The recipe index of the CURRENT locale.
 *
 * The recipes themselves are fanned out per locale by gatsby-source-jaen, but
 * the LISTING is a jaen page index, and a page index reads its entries from one
 * node's `childPages`. Asking for the canonical `JaenPage /recipes/` in every
 * locale would list the German pages and link to the German paths, whatever
 * language the visitor is reading.
 *
 * The translations in jaen-data carry a mirror index node per locale
 * (`JaenPage /sl/recipes/`) whose children are the localized recipes. This
 * looks for that node and falls back to the canonical one when it is absent,
 * because an index id that resolves to nothing does not render German — it
 * renders an empty page, which is worse than the wrong language.
 */
const useLocalizedIndexId = (canonicalId: string): string => {
  const {prefix, locale} = usePageLocale()
  const {jaenPages} = usePageContext()

  return useMemo(() => {
    if (!prefix || locale === 'de') return canonicalId

    const localizedId = canonicalId.replace(
      'JaenPage /',
      `JaenPage /${prefix}/`
    )

    return jaenPages?.some(page => page.id === localizedId)
      ? localizedId
      : canonicalId
  }, [canonicalId, jaenPages, locale, prefix])
}

export const useRecipePages = (options?: {unlimited?: boolean}) => {
  const index = useJaenPageIndex({
    jaenPageId: useLocalizedIndexId('JaenPage /recipes/')
  })

  // override index children to exclude a blog page if it is the current page
  const {jaenPage} = usePageContext()

  // Limit children count to 3 (sort by date)
  const children = index.childPages
    .filter(child => child.id !== jaenPage.id)
    .sort((a, b) => {
      const aDate = new Date(a.jaenPageMetadata?.blogPost?.date || '')
      const bDate = new Date(b.jaenPageMetadata?.blogPost?.date || '')

      return bDate.getTime() - aDate.getTime()
    })

    // Limit if limit is set
    .slice(0, options?.unlimited ? undefined : 5)

  const {featuredBlog, moreBlogs} = useMemo(() => {
    // The first child is the featured blog

    const featuredBlog = children[0]

    // The rest are the more blogs
    const moreBlogs = children.slice(1)

    return {
      featuredBlog,
      moreBlogs
    }
  }, [children])

  return {
    ...index,
    children,
    featuredBlog,
    moreBlogs
  }
}
