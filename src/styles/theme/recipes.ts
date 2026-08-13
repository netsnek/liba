/**
 * The site's component recipes, ported from `components/` and pruned to what a
 * call site can actually select.
 *
 * The pruning was measured, not guessed: every `variant="..."` string in the
 * remaining tsx files was counted after the dead routes were removed, and the
 * dynamic cases were checked by hand because a literal grep misses them. That
 * mattered twice — `Callouts.tsx` renders `<Alert variant={type}>` where type
 * defaults to 'default', so all four Alert variants are live despite only
 * `info` appearing as a literal, and `RezepteIndex.tsx` picks its tag buttons'
 * variant from a ternary.
 *
 * Dropped entirely, each with zero consumers after the prune: the Text, Avatar,
 * Checkbox, Switch, Input, Textarea and InputGroup recipes, Link's
 * `hover-opacity` and `right-bottom-nav`, Heading's `light`, and nine of the
 * fourteen Button variants: invisible, ghost-hover-opacity, ghost-hover-outline,
 * outline-hover-filled, pq-outline, pq-solid, pq-ghost, filledGreen,
 * filledYellow and filledRed. The three `pq-*` button variants died with the
 * PhotonQ marketing sections this fork never rendered; the `pq-*` SEMANTIC
 * TOKENS stay, because the top nav and the footer still read them.
 *
 * Token paths are untouched. v3 resolves tokens by path, so every
 * `components.button.solid.bgColor` string here means the same thing it did.
 */
import { defineRecipe, defineSlotRecipe } from '@chakra-ui/react';

/**
 * The six sizes the docs headings select, and the reason they are sizes at all.
 *
 * v2's docs Heading picked its size with a `fontSize` STYLE PROP, one flat pixel
 * value per level. That worked because v2 merged the styleConfig and the style
 * props into one object before serialising it, with `assignAfter`, so a scalar
 * prop deleted and replaced the styleConfig's whole responsive `fontSize` array.
 *
 * v3 does not merge in that order and cannot be made to. `cva()` runs the recipe
 * through `css()` FIRST, which turns `fontSize: ['3xl', null, '4xl']` into a
 * flat `fontSize` plus an `@media screen and (min-width: 48rem)` key, and only
 * then does use-resolved-props merge the style props on top. A style prop is
 * prop-first while the serialised recipe is condition-first, so the two never
 * collide: the prop overwrites the unconditional entry and the recipe's media
 * rule wins again from 768px up.
 *
 * A recipe variant has no such problem. Variants are merged as raw style objects
 * BEFORE the single `css()` call, so a flat `fontSize` here simply replaces the
 * responsive one from `defaultVariants.size` and no media entry for font-size is
 * ever emitted.
 *
 * `lineHeight` stays responsive, because v2's did: the docs Heading never
 * overrode it, so it kept size xl's `[1.33, null, 1.2]`.
 */
const docsHeadingSizes = Object.fromEntries(
  Object.entries({ h1: 36, h2: 30, h3: 24, h4: 20, h5: 18, h6: 16 }).map(
    ([level, px]) => [
      level,
      // A fresh array per level. `mergeWith` assigns array references straight
      // through and then mutates them in place on the next merge, so a shared
      // literal would be a live wire between the six entries.
      { fontSize: `${px}px`, lineHeight: [1.33, null, 1.2] }
    ]
  )
);

/**
 * v2 mapped `<Heading size="md">` to fontSize xl (1.25rem); v3 maps it to
 * textStyle md, which is 1rem. Barbara's sections pass sizes from `sm` to `xl`
 * — every cursive headline on the home page does — so without this scale they
 * would all quietly shrink. The values are v2's own, read off
 * `theme.components.Heading.sizes`.
 *
 * `base` carries the two declarations liba's `components/heading.ts` set and
 * netsnek's did not: the brand colour, and the family. The colour has to sit on
 * the element rather than be inherited from the body, because v2's `baseStyle`
 * put it there and a heading inside a coloured container relied on that.
 */
export const headingRecipe = defineRecipe({
  base: { fontFamily: 'heading', fontWeight: 'bold', color: 'brand.900' },
  variants: {
    size: {
      '4xl': { fontSize: ['6xl', null, '7xl'], lineHeight: 1 },
      '3xl': { fontSize: ['5xl', null, '6xl'], lineHeight: 1 },
      '2xl': { fontSize: ['4xl', null, '5xl'], lineHeight: [1.2, null, 1] },
      xl: { fontSize: ['3xl', null, '4xl'], lineHeight: [1.33, null, 1.2] },
      lg: { fontSize: ['2xl', null, '3xl'], lineHeight: [1.33, null, 1.2] },
      md: { fontSize: 'xl', lineHeight: 1.2 },
      sm: { fontSize: 'md', lineHeight: 1.2 },
      xs: { fontSize: 'sm', lineHeight: 1.2 },
      ...docsHeadingSizes
    },
    /**
     * The handwritten headline. Eight of them carry the home page and the two
     * recipe heroes, and every one is a `<Field.Text as={Heading}
     * variant="cursive">`.
     *
     * The family is spelled as the `cursive` TOKEN rather than as v2's literal
     * `'Shadows Into Light', sans-serif`, because fonts.ts declares exactly
     * that string under that name and a token survives a font swap. It is not
     * the CSS generic: Chakra resolves `fonts.cursive` first and emits
     * `var(--chakra-fonts-cursive)`.
     */
    variant: {
      cursive: { fontFamily: 'cursive', fontWeight: 'normal' }
    }
  }
});

/**
 * v2's stock Container was `{w: '100%', mx: 'auto', maxW: 'prose', px: '4'}`: a
 * flat 16px gutter at every width. v3's is `px: {base: '4', md: '6', lg: '8'}`,
 * so the gutter grows to 24px at md and to 32px at the site's pinned lg. The
 * site registered no Container styleConfig in v2, which is why nothing in the
 * diff mentions `px`: the default moved underneath every call site.
 *
 * The second half of the damage is not about the value at all. `cva()`
 * serialises a recipe's base BEFORE the style props are merged in, so the
 * responsive entries arrive as `@media` keys that a prop can no longer reach.
 * With v3's responsive default in place, Mushroom's `px={0}` would still render
 * 24px at md and 32px at lg. Restoring the scalar removes the `@media` keys, and
 * prop overrides behave the way they did in v2 again.
 */
export const containerRecipe = defineRecipe({
  base: { px: '4' }
});

/**
 * The site's four live variants, plus the parts of v2's Button base and size
 * scale that v3 moved.
 *
 * `fontWeight`  v2's base was `semibold`, v3's is `medium`.
 * `borderWidth` v2's base had none. v3 adds `1px` of transparent border to every
 *               button, which is 2px of width and 2px of height that v2 never
 *               paid. The `outline` variant takes the 1px back below.
 * `lineHeight`  v2's base was `1.2`. v3 keeps `1.2` in the base but then puts
 *               `textStyle` in every size, and a textStyle carries its own
 *               line-height as a length, so the base loses.
 * `fontSize`    the same textStyle carries a size. v3's `md` is 14px where v2's
 *               was 16px. The scale below is v2's own.
 * `gap`         v2 declared none and spaced icons with the `chakra-button__icon`
 *               span's `margin-inline-end: 0.5rem`. The codemod turns every
 *               `leftIcon`/`rightIcon` into a plain child, so that span is gone
 *               and the margin with it. 8px is what v2 rendered.
 *
 * `h`, `minW` and `px` are v2's too: v3 moved xs from 6 to 8, sm from 8 to 9 and
 * lg from 12 to 11, and shifted their paddings with them.
 */
export const buttonRecipe = defineRecipe({
  base: { fontWeight: 'semibold', borderWidth: 0 },
  variants: {
    /**
     * `textStyle: ''` is load-bearing, not leftover.
     *
     * A textStyle is expanded late, and the expansion beats a `lineHeight`
     * declared beside it in the same object. Its `fontSize` does not win that
     * fight, which is the confusing part: setting only fontSize and lineHeight
     * gives v2's size with v3's leading. Blanking the textStyle first is what
     * lets both values through.
     */
    size: {
      lg: {
        textStyle: '',
        h: '12',
        minW: '12',
        fontSize: 'lg',
        px: '6',
        gap: 2,
        lineHeight: 1.2
      },
      md: {
        textStyle: '',
        h: '10',
        minW: '10',
        fontSize: 'md',
        px: '4',
        gap: 2,
        lineHeight: 1.2
      },
      sm: {
        textStyle: '',
        h: '8',
        minW: '8',
        fontSize: 'sm',
        px: '3',
        gap: 2,
        lineHeight: 1.2
      },
      xs: {
        textStyle: '',
        h: '6',
        minW: '6',
        fontSize: 'xs',
        px: '2',
        gap: 2,
        lineHeight: 1.2
      }
    },
    variant: {
      /**
       * Every background below is spelled `bg`, not `bgColor`, and that is the
       * whole reason this variant behaves.
       *
       * v2 wrote `bgColor` here and emitted declarations in source order: the
       * variant's `background-color` first, a call site's `bg` prop after it,
       * and the later shorthand won. v3's engine does not preserve that order.
       * It sorts the final declarations by property, shorthands before
       * longhands, so a recipe's `background-color` is emitted AFTER a call
       * site's `background` and quietly beats it. A `bg` prop can therefore
       * never override a `bgColor` recipe in v3, whatever the call site says.
       *
       * v3's own button recipe uses `bg` for exactly this reason. Matching it
       * also collapses the two rival declarations into one: `bg` here lands on
       * the same key as the default recipe's `bg: colorPalette.solid` and
       * replaces it, instead of the pair sitting in the rule together.
       *
       * `borderRadius: 'full'` is this fork's own. netsnek.com rounds its
       * buttons to `xl`; every button on barbara-mauz.at is a pill.
       */
      solid: {
        borderRadius: 'full',
        px: 5,
        bg: 'components.button.solid.bgColor',
        color: 'components.button.solid.color',
        _hover: {
          bg: 'components.button.solid.hover.bgColor',
          opacity: 1
        },
        _focus: {
          bg: 'components.button.solid.hover.bgColor',
          opacity: 1
        },
        // v2 set neither of these on the variant and let the semantic tokens go
        // unread. They are wired up here because the tokens exist, name the
        // right colours, and v3's own defaults for both states are grey.
        _active: { bg: 'components.button.solid.active.bgColor', opacity: 1 },
        _disabled: {
          bg: 'components.button.solid.disabled.bgColor',
          color: 'components.button.solid.disabled.color'
        }
      },
      outline: {
        borderRadius: 'full',
        px: 5,
        textTransform: 'capitalize',
        // v2's outline button drew a 1px border. The base above sets 0 for every
        // other variant, so this variant asks for it back.
        borderWidth: '1px',
        borderColor: 'components.button.outline.borderColor',
        _hover: {
          borderColor: 'components.button.outline.hover.borderColor',
          opacity: 1
        },
        _focus: {
          bg: 'components.button.outline.hover.borderColor',
          opacity: 1
        }
      },
      // ghost and ghost-hover were byte-identical in v2. Both names are in use,
      // so both stay, but only one of them is written out.
      ghost: ghostButton(),
      'ghost-hover': ghostButton()
    }
  }
});

// `bg` rather than `bgColor` for the reason spelled out on the solid variant
// above: a longhand here cannot be overridden by a `bg` prop at the call site.
function ghostButton() {
  const hover = {
    bg: 'components.button.ghost.hover.bgColor',
    opacity: 1
  };

  return {
    borderRadius: 'full',
    px: 5,
    textTransform: 'capitalize',
    bg: 'transparent',
    opacity: 0.7,
    _hover: hover,
    _focus: hover
  };
}

/**
 * v2's Link base, restored where v3's diverges. Everything below `base` and the
 * two built-in variants is the site's own and unchanged.
 *
 * `color`. v2's Link base was `color: 'inherit'` and the site never overrode it,
 * so every link on every page took the text colour around it. v3 dropped the
 * base declaration and moved colour into the variants: both `plain`, which is
 * the recipe's defaultVariant and therefore what an unadorned <Link> selects,
 * and `underline` set `color: colorPalette.fg`. Registering
 * `html { colorPalette: 'brand' }` in system.ts gives that variable a value, so
 * without the two overrides below every default link on the site would turn
 * brand.600 in one step.
 *
 * The site variants do NOT need the same treatment. Chakra's variants are
 * exclusive within a group, so `<Link variant="pq-footer">` never picks up
 * `plain`, and neither site variant declares a colour of its own.
 *
 * `display`, `gap` and `alignItems`. v2's Link base declared none of the three,
 * so an <a> stayed inline and laid its children out in the normal flow. v3's
 * base is `display: inline-flex` with `gap: 1.5` and `alignItems: center`, which
 * reflows every link that wraps more than a word. `gap` and `alignItems` have to
 * be reset in their own right rather than left inert by `display: inline`,
 * because a call site that sets its own display brings them back to life.
 */
export const linkRecipe = defineRecipe({
  base: { display: 'inline', gap: 0, alignItems: 'normal' },
  variants: {
    variant: {
      plain: { color: 'inherit' },
      underline: { color: 'inherit' },
      'hover-theme': {
        _hover: { color: 'components.link._hover.color' },
        transition: 'color 0.1s ease-in-out'
      },
      // netsnek.com calls this one `footer`; this fork inherited PhotonQ's name
      // for it and the footer still selects it by that name.
      'pq-footer': {
        fontWeight: 500,
        opacity: 0.6,
        _hover: { opacity: 1 },
        transition: 'opacity 0.2s ease-in-out'
      },
      // The docs page's bottom-right link list. It survives the pruning because
      // it is selected through a props object rather than as a literal
      // `variant="…"` (src/pages/docs.tsx passes it to <Links props={{…}}/>),
      // which is exactly the case a grep for variant strings misses.
      'right-bottom-nav': {
        display: 'block',
        width: '100%',
        opacity: 0.7,
        _hover: { opacity: 1 },
        transition: 'opacity 0.1s ease-in-out'
      }
    }
  }
});

export const skeletonRecipe = defineRecipe({
  base: { borderRadius: 'md' }
});

/**
 * v2's UnorderedList and OrderedList, as a recipe.
 *
 * Those two components are gone in v3 and the MDX renderer reaches for
 * `<List.Root as="ul">` instead. That is the right replacement for the markup,
 * but it is not the same component: v2's UnorderedList was
 * `<List as="ul" styleType="initial" marginStart="1em">`, so the indent was part
 * of the component, not of the call site. Every bulleted list in the recipes and
 * the docs loses 16px of indent when the component does.
 *
 * `display` is the second half. A plain <ul> is a block box and v2 left it
 * alone; v3's root is `display: flex` with `flexDirection: column`.
 *
 * A flat `marginInlineStart` rather than one scoped to `&:is(ul, ol)`, so that a
 * call site can still override it with a prop. DocsIndex does exactly that.
 */
export const listSlotRecipe = defineSlotRecipe({
  slots: ['root', 'item', 'indicator'],
  base: {
    root: { display: 'block', marginInlineStart: '1em' }
  }
});

/**
 * v2's Kbd base, in the four places v3's differs. Measured on the `/` badge in
 * the search button, which is the only Kbd the site renders.
 *
 * v2 sized the glyph relative to its context with `fontSize: '0.8em'` and
 * `px: '0.4em'`, and left `lineHeight: 'normal'`. v3 sets none of the three.
 */
export const kbdRecipe = defineRecipe({
  base: {
    fontSize: '0.8em',
    lineHeight: 'normal',
    px: '0.4em',
    wordSpacing: 'normal'
  },
  // v3 gave Kbd a size axis that v2 did not have, and every entry in it sets a
  // textStyle and a fixed height. Both have to go for the base above to be
  // reachable.
  variants: {
    size: Object.fromEntries(
      ['sm', 'md', 'lg'].map(size => [size, { textStyle: '', height: 'auto' }])
    )
  }
});

/**
 * v2's Divider is v3's Separator, and it lost the one declaration the site
 * relied on: `opacity: 0.6`. v3's base is `{display: 'block', borderColor:
 * 'border'}`. Call sites that set `opacity` themselves were never affected.
 */
export const separatorRecipe = defineRecipe({
  base: { opacity: 0.6 }
});

/**
 * v2's Breadcrumb declared almost nothing: one base slot, `link`, carrying
 * `color: 'inherit'`. Everything the crumbs looked like came from the page
 * around them. v3's recipe is opinionated where v2's was empty:
 *
 *   list.color      `fg.muted`, so the separator chevrons darken.
 *   size.md.list    `textStyle: sm`, and a v3 textStyle is a pair, so it brings
 *                   `lineHeight: 1.25rem` where v2 inherited the unitless 1.5.
 *   size.md.list    `gap: 1.5` (6px). v2 had no gap and spaced the crumbs with
 *                   `mx` on the separator, from Breadcrumb's `spacing` prop,
 *                   which defaults to 0.5rem — `gap: 2` here.
 */
export const breadcrumbSlotRecipe = defineSlotRecipe({
  slots: [
    'link',
    'currentLink',
    'item',
    'list',
    'root',
    'ellipsis',
    'separator'
  ],
  base: {
    list: { color: 'inherit' },
    separator: { color: 'inherit', opacity: 1 }
  },
  // `gap` and `lineHeight` have to sit in the size variant, not in `base`: v3
  // declares both inside `size`, and a variant is applied after the base it
  // would otherwise be overriding.
  variants: {
    size: Object.fromEntries(
      ['sm', 'md', 'lg'].map(size => [
        size,
        { list: { gap: 2, lineHeight: 1.5 } }
      ])
    )
  }
});

export const tooltipSlotRecipe = defineSlotRecipe({
  slots: ['content'],
  base: {
    content: {
      borderRadius: 'md',
      bgColor: 'components.tooltip.bgColor',
      color: 'shared.text.default'
    }
  }
});

/**
 * v2's `container` slot is v3's `root`. All four variants are reachable through
 * `<Alert variant={type}>` in Callouts.tsx, which is the whole point of the
 * component: docs pages render callouts by type.
 */
export const alertSlotRecipe = defineSlotRecipe({
  slots: ['root', 'title', 'description', 'indicator', 'content'],
  variants: {
    variant: Object.fromEntries(
      ['default', 'info', 'warning', 'error'].map(kind => [
        kind,
        {
          root: {
            border: '1px solid',
            bgColor: `components.callout.${kind}.container.bgColor`,
            borderColor: `components.callout.${kind}.container.borderColor`,
            color: `components.callout.${kind}.container.color`
          }
        }
      ])
    )
  }
});

/**
 * v2's item/button/panel are v3's item/itemTrigger/itemContent.
 *
 * The four `textAlign`/`fontSize` declarations are the site's own, ported
 * unchanged. Everything else restores a v2 base that v3 either dropped or
 * replaced, and none of it was written down in v2 for the usual reason: the site
 * never overrode it, so there was nothing to port.
 *
 * `lineHeight` is the one that moves the nav. v3's default `size` is `md`, whose
 * itemTrigger is `{textStyle: 'md', py: ...}`, and `textStyle: md` is a pair:
 * `fontSize: md` AND `lineHeight: 1.5rem`. The leftNav variant is applied after
 * `size` and its `fontSize: 'sm'` wins the first half, so the trigger ends up as
 * 14px text in a 24px line box where v2 inherited the unitless 1.5 and computed
 * 21px. A unitless value here restores the recomputation.
 *
 * `itemIndicator` needs two things v2 got for free. Its colour: v3 paints the
 * chevron `fg.subtle` where v2's AccordionIcon inherited. And `display: flex`,
 * which is what makes the arrow land on v2's pixel — v2 put the `rotate(-90deg)`
 * straight on the <svg>, so the rotation was about the glyph's own centre, while
 * v3 wraps the icon in a block-level indicator whose height is the line box.
 */
export const accordionSlotRecipe = defineSlotRecipe({
  slots: [
    'root',
    'item',
    'itemTrigger',
    'itemContent',
    'itemBody',
    'itemIndicator'
  ],
  variants: {
    variant: {
      leftNav: {
        root: { fontSize: 'sm' },
        item: { borderWidth: 0 },
        itemTrigger: {
          textAlign: 'left',
          fontSize: 'sm',
          lineHeight: 1.5,
          fontWeight: 'normal',
          px: 4,
          gap: 0
        },
        itemContent: {
          paddingTop: 0,
          paddingRight: 0,
          fontSize: 'sm',
          /**
           * v2's `reduceMotion`, and the 4px it was quietly worth.
           *
           * PageDirectory passed `reduceMotion` to v2's Accordion on purpose,
           * with a comment: a panel toggled while the nav is hidden measures an
           * open height of 0 and gets stuck expanded but invisible. v3 has no
           * such prop and drives the collapse from the recipe instead, so the
           * guard is reinstated here by taking the animation away.
           *
           * `overflow` is the half that shows up in a screenshot. v3 pairs the
           * animation with `overflow: hidden`, which makes itemContent a block
           * formatting context, and a BFC traps the margins of the items inside
           * it. With no animation left to clip, visible is both correct and
           * free.
           */
          overflow: 'visible',
          _open: { animationName: 'none' },
          _closed: { animationName: 'none' }
        },
        itemBody: { paddingTop: 0, paddingRight: 0, paddingLeft: 4 },
        itemIndicator: { color: 'inherit', display: 'flex' }
      }
    }
  }
});

/**
 * `theme-hover` has no literal call site but is the default variant, so it
 * reaches every menu in the site.
 */
export const menuSlotRecipe = defineSlotRecipe({
  slots: ['content', 'item', 'itemGroupLabel'],
  variants: {
    variant: {
      'theme-hover': {
        item: {
          _hover: {
            bgColor: 'leftNav.bottomNav.menu.item.active.bgColor',
            color: 'leftNav.bottomNav.menu.item.active.textColor'
          },
          _focus: {
            bgColor: 'leftNav.bottomNav.menu.item.active.bgColor',
            color: 'leftNav.bottomNav.menu.item.active.textColor'
          },
          transition:
            'background-color 0.1s ease-in-out, color 0.1s ease-in-out'
        }
      }
    }
  },
  defaultVariants: { variant: 'theme-hover' }
});
