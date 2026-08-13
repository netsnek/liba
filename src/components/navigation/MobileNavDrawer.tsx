import { Box, Collapsible, Flex, HStack, Spacer } from '@chakra-ui/react';
import { Global } from '@emotion/react';
import { useLocation } from '@reach/router';
import { FaLink } from '@react-icons/all-files/fa/FaLink';
import { FC } from 'react';
import { useLocalizeHref } from '../../contexts/locale';
import { useMenuStructureContext } from '../../contexts/menu-structure';
import useNavOffset from '../../hooks/use-nav-offset';
import LanguageSwitcher from '../LanguageSwitcher';
import TbUsers from '../icons/tabler/TbUsers';
import SearchMenu from '../search-menu';
import NavbarControls from './NavbarControls';
import PageDirectory from './page-directory/PageDirectory';

interface MobileNavDrawerProps {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}

/**
 * The mobile navigation drawer.
 * This is used for mobile devices and contains all core menus and search functionalities.
 */
const MobileNavDrawer: FC<MobileNavDrawerProps> = ({
  isOpen,
  onOpen,
  onClose
}) => {
  const { menuStructure } = useMenuStructureContext();
  const navOffset = useNavOffset();
  const { pathname } = useLocation();
  const localizeHref = useLocalizeHref();

  return (
    <>
      <Global
        styles={{
          body: {
            overflow: isOpen ? 'hidden' : 'auto'
          }
        }}
      />
      <Box position="fixed" top={`calc(64px)`} left={0} zIndex={3}>
        <Collapsible.Root open={isOpen}>
          <Collapsible.Content>
            <Flex
              direction="column"
              w="100vw"
              h={`calc(100vh - ${navOffset})`}
              bg="shared.body.bgColor"
              pt={9}
              px={9}
              overflowY="scroll"
            >
              {/* The drawer is the whole navigation on a phone, so the
                  switcher sits in it beside the search field. */}
              <HStack alignItems="center" gap={2}>
                <SearchMenu />
                <LanguageSwitcher />
              </HStack>
              <Box mt={5}>
                <PageDirectory
                  isMobile
                  closeMobileDrawer={onClose}
                  data={menuStructure}
                  baseMenuItems={[
                    {
                      // These two sections are leftovers of the upstream docs
                      // shell and carry no key in messages.ts, so their labels
                      // stay as they are; the paths follow the locale.
                      name: 'Community Research',
                      icon: <TbUsers />,
                      items: [
                        {
                          name: 'Experiments',
                          href: localizeHref('/experiments'),
                          isActive: pathname?.startsWith(
                            localizeHref('/experiments')
                          )
                        }
                      ]
                    },
                    {
                      name: 'More',
                      icon: <FaLink />,
                      items: [
                        {
                          name: 'PhotonQ',
                          href: localizeHref('/')
                        }
                      ]
                    }
                  ]}
                  path={pathname}
                />
              </Box>
              <Spacer />
              <NavbarControls isMobile />
            </Flex>
          </Collapsible.Content>
        </Collapsible.Root>
      </Box>
    </>
  );
};

export default MobileNavDrawer;
