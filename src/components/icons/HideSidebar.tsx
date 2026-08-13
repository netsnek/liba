import { Icon, IconProps } from '@chakra-ui/react';
import React, { FC } from 'react';

/**
 * Hide sidebar icon.
 *
 * `asChild={false}` and `boxSize` are both v3 defaults that have to be taken
 * back, and they are separate problems.
 *
 * v3's Icon computes `asChild: !props.as`, so an Icon given no `as` is an
 * asChild icon: it drops its own `<svg>` and clones its single child instead.
 * The two `<path>` elements below are not a single child, so the wrapper the
 * paths need is exactly what would go missing.
 *
 * v3's icon recipe then defaults to `size="inherit"`, which sets no box at all,
 * where v2's Icon base was a flat `w: 1em, h: 1em`. Without a size an inline
 * svg falls back to the replaced-element default of 300x150. Both sit before
 * `{...props}` so a caller can still override either.
 */
const HideSidebarIcon = (props: IconProps) => {
  return (
    <Icon
      asChild={false}
      boxSize="1em"
      viewBox="0 0 16 16"
      fill="currentColor"
      {...props}
    >
      <path
        fillRule="evenodd"
        d="M4.177 7.823l2.396-2.396A.25.25 0 017 5.604v4.792a.25.25 0 01-.427.177L4.177 8.177a.25.25 0 010-.354z"
      ></path>
      <path
        fillRule="evenodd"
        d="M0 1.75C0 .784.784 0 1.75 0h12.5C15.216 0 16 .784 16 1.75v12.5A1.75 1.75 0 0114.25 16H1.75A1.75 1.75 0 010 14.25V1.75zm1.75-.25a.25.25 0 00-.25.25v12.5c0 .138.112.25.25.25H9.5v-13H1.75zm12.5 13H11v-13h3.25a.25.25 0 01.25.25v12.5a.25.25 0 01-.25.25z"
      ></path>
    </Icon>
  );
};

export default HideSidebarIcon;
