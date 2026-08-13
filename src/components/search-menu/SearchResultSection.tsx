import {
  HeadingProps,
  Heading,
  HStack,
  Box,
  Separator,
  Icon,
  VStack,
  Stack,
  List
} from '@chakra-ui/react';
import { FC, ReactNode } from 'react';
import SearchResultItem from './SearchResultItem';
import { TSearchResultSection } from '../../utils/search/types';
import TbBooks from '../icons/tabler/TbBooks';
import TbBookOff from '../icons/tabler/TbBookOff';
import { FaBook } from '@react-icons/all-files/fa/FaBook';

/**
 * The search menu section title component for displaying a search result section title.
 */
export const SearchResultSectionTitle: FC<
  HeadingProps & {
    title: string;
    idx: number;
    icon?: ReactNode;
  }
> = ({ title, idx, icon, ...props }) => {
  const heading = (
    <Heading
      key={-1}
      // v2 set this label with a bare `fontSize="12px"` prop, which replaced
      // the default size xl's whole responsive `fontSize` array. v3 serialises
      // the recipe first, so xl's `['3xl', null, '4xl']` arrives as a flat
      // entry plus an `@media (min-width: 48rem)` key that a prop cannot
      // reach: 12px below 768px and 36px above it, a twelve-pixel label at
      // thirty-six on every page that can be reached with the `/` key.
      //
      // `h6` is picked for its shape rather than its name: it is one of the
      // sizes styles/theme/recipes.ts defines itself, so it emits no media
      // rule for font-size (and no textStyle, unlike the sizes that merge with
      // v3's own scale), which lets the 12px below win at every width again.
      // Its `lineHeight` is `[1.33, null, 1.2]`, which is what v2 inherited
      // from size xl and kept. Both stay ahead of the `{...props}` spread so a
      // caller can still override either.
      //
      // netsnek.com spells this as a `menu-group` entry in `siteHeadingSizes`;
      // liba's recipes.ts has no such entry, and adding one is a theme change.
      size="h6"
      fontSize="12px"
      {...(!icon && {
        mb: 2,
        mt: idx === 0 ? 2 : 5
      })}
      color="components.menu.groupTitle.color"
      {...props}
    >
      {title}
    </Heading>
  );

  if (icon) {
    return (
      <HStack
        mb={2}
        mt={idx === 0 ? 2 : 5}
        css={{
          // One ampersand: emotion expands each `&` to this element's own
          // class, so `& & svg` was `.css-x .css-x svg` and never matched.
          '& svg': {
            stroke: props.color ?? 'components.menu.groupTitle.color'
          }
        }}
      >
        {icon}
        {heading}
      </HStack>
    );
  }
  return heading;
};

/**
 * The search menu section component for displaying a search result section containing multiple search result items.
 */
export const SearchResultSection: FC<{
  section: TSearchResultSection;
  icon?: ReactNode;
  idx: number;
  query: string;
  defaultHighlight?: boolean;
  onItemClickCapture?: () => void;
  isDocs?: boolean;
}> = ({
  section,
  idx,
  icon,
  query,
  defaultHighlight,
  onItemClickCapture,
  isDocs
}) => {
  const pageToWithoutHash = (page: string) => {
    const hashIndex = page.indexOf('#');
    return hashIndex === -1 ? page : page.slice(0, hashIndex);
  };

  return (
    <Stack key={idx} w="full" gap="1">
      {isDocs && (
        <SearchResultItem
          item={{
            title: section.title,
            to: section.results?.[0]?.to
              ? pageToWithoutHash(section.results?.[0]?.to)
              : (section.to ?? ''),
            description: ''
          }}
          query={query}
          id={-1}
          icon={<FaBook />}
        />
      )}
      {/* <SearchResultSectionTitle title={section.title} idx={idx} icon={icon} /> */}
      {/* <Separator /> */}
      <List.Root as="ul" listStyleType="none" ml={isDocs ? 4 : 0}>
        <List.Item>
          {section.results.map((result, i) => (
            <SearchResultItem
              item={result}
              query={query}
              id={idx + i}
              key={i}
              defaultFocus={defaultHighlight && i === 0}
              onClickCapture={onItemClickCapture}
              icon={section.resultIcon ?? icon}
              isDocs={isDocs}
            />
          ))}
        </List.Item>
      </List.Root>
    </Stack>
  );
};
