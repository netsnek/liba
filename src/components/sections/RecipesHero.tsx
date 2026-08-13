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

const RecipesHero: FC = () => {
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
        //gap={{ base: 8, md: 16 }}
        pt={{ base: 8, md: 16 }}
        //px={{ base: 8, md: 16 }}
        id="RecipeHero"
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
            {/* <AspectRatio ratio={1 / 1.04} w="full" h="auto" maxH="700px"> */}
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
                  objectFit="contain"
                  w="full"
                  h="full"
                  //ml={{ base: 8, md: 16 }}
                  asChild><Field.Image
                    name="RecipeHeroimage"
                    defaultValue="/images/sweets-image-3.png"
                    alt="RecipeHero image"
                  /></Box>
                {/* <Image
                  src="images/header-portrait-image.png"
                  alt="RecipeHero image"
                  objectFit="cover"
                  w="full"
                  h="full"
                  sx={{
                    //borderRadius: 'md',
                    //filter: 'drop-shadow(1px 2px 2px rgb(0 0 0 / 0.1))'
                  }}
                /> */}
              </Box>
            {/* </AspectRatio> */}
          </Box>
          <VStack
            // as={FadeIn}
            pt={`calc(${navOffset})`}
            gap={4} align="left"
            gridArea="content"
            pr={{ base: 8, md: 16 }}
          >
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
              name="RecipeHeroTitle"
              defaultValue={intl.formatMessage({
                id: 'RecipeHeroTitle',
                defaultMessage: '<u>Rezepte</u>'
              })}
            />
            <Field.Text
              as={Text}
              fontSize={'lg'}
              opacity={0.5}
              textAlign="left"
              name="RecipeHeroLead"
              defaultValue={intl.formatMessage({
                id: 'RecipeHeroLead',
                defaultMessage:
                  'Werde dir bewusst, wie deine Ernährung Körper und Geist beeinflusst – und erlerne die Kunst, dein Wohlbefinden gezielt zu steuern.'
              })}
            />
          </VStack>
          <Box gridArea="customer" p={16}>
            {/* <Text>Customer Testimonials or Data</Text> */}
            {/* <ScrollArrows isVisible={scrollPos < 100} /> */}
            <Field.Text
              as={Heading}
              fontSize={{ base: '2xl', lg: '4xl' }}
              lineHeight={1}
              fontWeight="900"
              textAlign="center"
              name="RecipeLead2"
              defaultValue={intl.formatMessage({
                id: 'RecipeLead2',
                defaultMessage: 'Was gibts heute?'
              })}
            />
            {/* Any additional content for the customer area goes here */}
          </Box>
        </Container></Grid>
    </Box>
  );
};

export default RecipesHero;
