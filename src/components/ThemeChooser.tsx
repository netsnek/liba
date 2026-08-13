import { ColorMode, DarkMode, LightMode, useColorMode } from 'jaen';
import { CheckIcon, MoonIcon, SunIcon } from './icons/chakra';
import {
  Button,
  ButtonProps,
  Icon,
  IconProps,
  Menu,
  MenuRootProps
} from '@chakra-ui/react';
import { FC, ReactNode, memo } from 'react';

interface IThemeChooserProps {
  menuProps?: Partial<MenuRootProps>;
  buttonProps?: Partial<ButtonProps>;
  buttonIconProps?: IconProps;
  buttonContent?: ReactNode;
  forceMenuColorMode?: ColorMode;
}

/**
 * The theme toggle component including a menu with the available theme options.
 */
const ThemeChooser: FC<IThemeChooserProps> = ({
  menuProps,
  buttonProps,
  buttonIconProps,
  buttonContent,
  forceMenuColorMode
}) => {
  const { colorMode, toggleColorMode } = useColorMode();

  const isLightColorMode = colorMode === 'light';

  const menuList = (() => {
    // No portal, as in v2. DarkMode and LightMode are DOM elements in v3, and
    // a portal would drop the list outside the one wrapping it here, which is
    // the whole of forceMenuColorMode.
    const list = (
      <Menu.Positioner>
        <Menu.Content>
          <MemoizedColorModeMenuItems
            currentColorMode={colorMode}
            toggleColorMode={toggleColorMode}
          />
        </Menu.Content>
      </Menu.Positioner>
    );
    if (!forceMenuColorMode) {
      return list;
    }

    if (forceMenuColorMode === 'dark') {
      return <DarkMode>{list}</DarkMode>;
    }
    return <LightMode>{list}</LightMode>;
  })();

  return (
    <Menu.Root
      id="navbar-color-mode-menu"
      {...menuProps}
      lazyMount
      unmountOnExit
      positioning={{
        placement: 'top'
      }}
    >
      <Menu.Trigger asChild>
        <Button
          size="sm"
          flexGrow={1}
          variant="ghost-hover"
          textAlign="left"
          color="shared.text.default"
          {...buttonProps}
        >
          <Icon
            as={isLightColorMode ? SunIcon : MoonIcon}
            {...buttonIconProps}
          />
          {buttonContent}
        </Button>
      </Menu.Trigger>
      {menuList}
    </Menu.Root>
  );
};

/**
 * The selected-state check compares against the chakra color mode, so the mode
 * has to be a stable id of its own rather than the lowercased caption. Label
 * and id are therefore separate.
 */
const colorModes = [
  { id: 'light', label: 'Light' },
  { id: 'dark', label: 'Dark' },
  { id: 'system', label: 'System' }
] as const;
// TODO: Fix system color mode toggle (doesnt work - doesnt stay in sync with
// system). All three rows call toggleColorMode, which only ever writes 'light'
// or 'dark', and the check is against currentColorMode, which is the RESOLVED
// mode ('light' | 'dark') — so System never selects system and never shows the
// tick. That is v2's behaviour verbatim and is left alone here on purpose, this
// pass being a like-for-like v3 migration. Fixing it needs
// onSelect={() => setColorMode(mode.id)} plus the preference (next-themes'
// `theme`) rather than the resolved mode to compare against, which the jaen
// seam does not hand out yet.
/**
 * Memoized color mode menu items.
 */
const MemoizedColorModeMenuItems = memo<{
  currentColorMode: ColorMode;
  toggleColorMode: () => void;
}>(
  ({ currentColorMode, toggleColorMode }) => {
    return (
      <>
        {colorModes.map((mode, i) => {
          const isCurrentColorMode = currentColorMode === mode.id;
          return (
            <Menu.Item
              key={i}
              position="relative"
              disabled={isCurrentColorMode}
              onSelect={!isCurrentColorMode ? toggleColorMode : undefined}
              // The codemod stamped the literal "item-0" on all three. In v3
              // the value IS the item's DOM id (zag builds `${menuId}/${value}`
              // and resolves both the select listener and the highlight by
              // getElementById), so three identical values collapse the rows
              // onto one node: all three paint data-highlighted together and
              // only the first one's handler ever fires. mode.id is already the
              // stable key this list compares against.
              value={mode.id}
            >
              {mode.label}
              {isCurrentColorMode && (
                <CheckIcon
                  position="absolute"
                  right={3}
                  top="50%"
                  transform="translateY(-50%)"
                  boxSize="10px"
                />
              )}
            </Menu.Item>
          );
        })}
      </>
    );
  },
  (prevProps, nextProps) =>
    prevProps.currentColorMode === nextProps.currentColorMode
);

export default ThemeChooser;
