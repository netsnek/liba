import {
  AspectRatio,
  Box,
  Button,
  Grid,
  Heading,
  HStack,
  Text,
  VStack,
  Image,
  Container,
  chakra,
  Stack,
  useBreakpointValue,
} from '@chakra-ui/react';
import { FC, useEffect, useMemo, useRef, useState } from 'react';
import { useIntl } from 'react-intl';

import { Field, useAuth } from 'jaen';
import useNavOffset from '../../hooks/use-nav-offset';
import { Link } from 'gatsby-plugin-jaen';

// import {useContactModal} from '../services/contact'
import Netsnek from '../../gatsby-plugin-jaen/components/Netsnek';
import useScrollPosition from '../../hooks/use-scroll-position';
import { FadeIn } from '../FadeIn';
import { useContactModal } from '../../services/contact';
import { UncontrolledMdxField } from 'jaen-fields-mdx';
import SvgMdxEditor from '../mdx-editor/SvgMdxEditor';

interface ScrollArrowsProps {
  isVisible: boolean;
}

const ScrollArrows: React.FC<ScrollArrowsProps> = ({ isVisible }) => {
  return (
    <Box
      alignSelf="flex-end"
      h="100px"
      opacity={isVisible ? '1' : '0'}
      transition={'opacity 0.5s ease-in-out'}
      position="relative"
    >
      {Array.from({ length: 3 }, (_, index) => (
        <Box
          key={index}
          position="absolute"
          left="50%"
          top={`${index * 16}px`}
          w="24px"
          h="24px"
          animation={`scrollarrows 2s infinite ${index * 0.15}s`} // Add animationDelay here
          opacity="0"
          borderRadius={'sm'}
          // borderLeft='2px solid'
          // borderBottom='2px solid'
          // borderColor='brand.500' // Use color from theme
          boxShadow="-2px 2px 2px rgba(0, 0, 0, 0.1)"
          transform="translateX(-50%) rotate(-45deg)"
        />
      ))}
    </Box>
  );
};

const Hero: FC = () => {
  const navOffset = useNavOffset();
  const intl = useIntl();

  const isAuthenticated = useAuth().user !== null;

  //const {ref, scrollTop} = useScrollSync(500)
  const scrollPos = useScrollPosition();

  const contactModal = useContactModal()

  const onContactClick = () => {
    contactModal.onOpen({
      meta: {}
    })
  };

  /**
   * The `?? VStack` is the base value again, and it can never be reached.
   * `useBreakpointValue` types its return as `T | undefined` because a value
   * object may be missing the matched breakpoint's key, but it also narrows the
   * media queries it evaluates to `Object.keys(value)`, so the only names it can
   * match here are the two spelled out below. Naming the fallback is what makes
   * this a component type rather than a possibly-undefined one, which `asChild`
   * needs — in v2 the same `undefined` would silently have rendered the plain
   * VStack.
   */
  const ComponentFade = useBreakpointValue({ base: VStack, md: FadeIn }) ?? VStack;

  return (
    <Box as="header" backgroundColor='#dee9ec'>
      <Grid
        maxW="6xl"
        // h={{ base: 'max-content', md: `calc(100vh - ${navOffset} - 200px)` }}
        // minH="700px"
        position="relative"
        templateAreas={{
          base: `"image" "content" "customer"`,
          md: `"content image" "customer customer"`
        }}
        gridTemplateColumns={{ md: '1fr 1fr' }}
        gridTemplateRows={{ base: 'auto 1fr auto', md: '1fr auto' }}
        pt={{ base: 8, md: 16 }}
        pb={{ base: '16', lg: '0' }}
        px={{ base: 8, md: 16 }}
        id="hero"
        //p={{ base: 5, lg: 0 }}
        // pt={`calc(${navOffset})`}
        overflow="hidden"
        asChild
      ><Container>
          <Box
            // as={FadeIn}
            position="relative"
            gridArea="image"
          >
            <AspectRatio ratio={1 / 1.04} w="full" h="auto" maxH="700px">
              <Box position="relative" w="full" h="full">
                {/* v2's `as={Field.Image}` took the field's own props alongside
                    the style props. asChild makes the field a real child, so
                    `name`, `defaultValue` and `alt` go with it while the style
                    props stay on the Box — the codemod left all of them on the
                    Box, where `name` is not a prop at all and `defaultValue`
                    would have become an uncontrolled-input attribute.
                    The Box's class reaches the same element it reached in v2:
                    the field hands its className down to the picture. */}
                <Box
                  objectFit="cover"
                  w="full"
                  h="full"
                  ml={{ base: 8, md: 16 }}
                  asChild><Field.Image
                    name="heroimage"
                    defaultValue="/images/header-portrait-image.png"
                    alt="hero image"
                  /></Box>
                {/* <Image
                  src="images/header-portrait-image.png"
                  alt="hero image"
                  objectFit="cover"
                  w="full"
                  h="full"
                  sx={{
                    //borderRadius: 'md',
                    //filter: 'drop-shadow(1px 2px 2px rgb(0 0 0 / 0.1))'
                  }}
                /> */}
              </Box>
            </AspectRatio>
          </Box>
          <VStack
            pt={`calc(${navOffset})`}
            gap={4}
            align="left"
            alignItems="flex-start"
            //justify="flex-start"
            gridArea="content"
            pr={{ base: 8, md: 16 }}
            asChild
          ><ComponentFade>
              <Heading
                as="h3"
                variant="cursive"
                size={{ base: 'sm', lg: 'md' }}
                style={{ animationDelay: '300ms' }}
                fontWeight="500"
                //textTransform="uppercase"
                lineHeight="1.5em"
                letterSpacing="4.2px"
              >
                {intl.formatMessage({
                  id: 'EyebrowHealthy',
                  defaultMessage: 'Gesund'
                })}
                <chakra.span color="brand.500">·</chakra.span>
                {intl.formatMessage({
                  id: 'EyebrowSimple',
                  defaultMessage: 'Einfach'
                })}
                <chakra.span color="brand.500">·</chakra.span>
                {intl.formatMessage({
                  id: 'EyebrowHonest',
                  defaultMessage: 'Ehrlich'
                })}
              </Heading>
              <Field.Text
                as={Heading}
                fontSize={{ base: '2xl', lg: '4xl' }}
                lineHeight={1}
                fontWeight="900"
                textAlign="left"
                name="HeroTitle"
                defaultValue={intl.formatMessage({
                  id: 'HeroTitle',
                  defaultMessage:
                    'Dein <u>Leben</u>. <br/> Deine <u>Ernährung</u>. <br/> Perfekt abgestimmt.'
                })}
              />
              <Field.Text
                as={Text}
                fontSize={'lg'}
                opacity={0.5}
                textAlign="left"
                name="HeroLead"
                defaultValue={intl.formatMessage({
                  id: 'HeroLead',
                  defaultMessage:
                    'Werde dir bewusst, wie deine Ernährung Körper und Geist beeinflusst – und erlerne die Kunst, dein Wohlbefinden gezielt zu steuern.'
                })}
              />
              <HStack gap={4} mt={4}>
                <Button
                  variant="solid"
                  filter="drop-shadow(1px 2px 2px rgb(0 0 0 / 0.1))"
                  onClick={onContactClick}
                >
                  {intl.formatMessage({
                    id: 'ContactCta',
                    defaultMessage: 'Lernen wir uns kennen'
                  })}
                </Button>
                {/* <Button
                  variant="outline"
                  bg={'white'}
                  filter="drop-shadow(1px 2px 2px rgb(0 0 0 / 0.1))"
                  onClick={() => (window.location.href = '/docs')}
                  borderWidth={2}
                >
                  Projekte ansehen
                </Button> */}
              </HStack>
            </ComponentFade></VStack>
          <Box gridArea="customer">
            {/* <Text>Customer Testimonials or Data</Text> */}
            {/* <ScrollArrows isVisible={scrollPos < 100} /> */}
            {/* Any additional content for the customer area goes here */}
          </Box>
        </Container></Grid>
    </Box>
  );
};

export default Hero;
