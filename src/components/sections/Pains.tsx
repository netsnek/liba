import {
  Image,
  Box,
  Container,
  Heading,
  Text,
  GridItem,
  Grid,
  HStack,
  Center,
  Button,
  Flex,
} from '@chakra-ui/react';
import { Field, Head } from 'jaen'
import { useIntl } from 'react-intl';
import { useContactModal } from '../../services/contact';

const Pains = () => {
  const intl = useIntl();
  const contactModal = useContactModal()

  const onContactClick = () => {
    contactModal.onOpen({
      meta: {}
    })
  };
  return (
    <Flex
      id='meine_beratung'
      as="section"
      flexDir={{ base: 'column', lg: 'row' }}
      w={"full"}
      borderRadius="2xl"
      mb={{ base: '0', lg: '16' }}
      position="relative"
      overflow={{ base: 'hidden', lg: 'visible' }}
      px={0}
      pb={8}
      zIndex={0}>
      <Image
        w={"500px"}
        mb="8"
        src="images/pains-image-1.png"
        alt="grapes"
      />
      <Container
        maxW="2xl"
        pt={{ base: '0', lg: '16' }}
      >
        <Field.Text
          as={Text}
          //variant="cursive"
          mb="8"
          size={{ base: 'xl', lg: '2xl' }}
          style={{ animationDelay: '300ms' }}
          fontWeight="500"
          //textTransform="uppercase"
          lineHeight="1.5em"
          //letterSpacing="4.2px"
          textAlign="left"
          name="PainsSectionHeading1"
          borderLeft={"4px solid"}
          borderColor={"brand.500"}
          pl={8}
          defaultValue={intl.formatMessage({
            id: 'PainsSectionHeading1',
            defaultMessage:
              'Fühlst du dich im Alltag <i>energielos</i>?<br/>\nStrebst du danach, endlich <i>konzentrierter</i> arbeiten zu können?<br/>\nFühlst du dich abends regelmäßig <i>erschöpft und ausgebrannt</i>?<br/>\nMöchtest du deine Zeit <i>aktiver und erfüllter</i> nutzen können?<br/>'
          })}
        />
        <Field.Text
          //mt={{ base: '20 !important', md: '0' }}
          mb="8"
          as={Heading}
          fontSize={{ base: 'xl', lg: '2xl' }}
          lineHeight={1}
          //fontWeight="bold"
          textAlign="left"
          name="PainsSectionHeading2"
          defaultValue={intl.formatMessage({
            id: 'PainsSectionHeading2',
            defaultMessage:
              'Wenn du dich in den Punkten wiederfindest, stehen die Chancen gut, dass du von einem unverbindlichen Kennenlernen profitieren wirst.'
          })}
        />
        <Field.Text
          //mt={{ base: '20 !important', md: '0' }}
          mb="8"
          as={Text}
          fontSize={{ base: 'md', lg: 'lg' }}
          lineHeight={1}
          //fontWeight="bold"
          textAlign="left"
          name="PainsSectionSubheading1"
          defaultValue={intl.formatMessage({
            id: 'PainsSectionSubheading1',
            defaultMessage:
              'Mein Ziel ist es, dass du nicht nur deine eigenen Ziele übertriffst, sondern auch außerhalb der Arbeit aktiv und erfüllt leben kannst. Jeder Tag bietet dir 24 Stunden. Wenn du gesunde 8 Stunden schläfst, bleiben dir noch 16 wertvolle Stunden – und jede einzelne davon sollte lebenswert sein.'
          })}
        />
        <Flex
          alignItems="center"
          flexDir={{ base: 'column-reverse', lg: 'row' }}
        >
          <Button
            mr={{ base: '0', lg: '8' }}
            onClick={onContactClick}
          >
            {intl.formatMessage({
              id: 'ContactCta',
              defaultMessage: 'Lernen wir uns kennen'
            })}
          </Button>
          <Field.Text
            mb={{ base: '2', md: '0' }}
            //mb="8"
            as={Text}
            fontSize={{ base: 'sm', lg: 'md' }}
            //opacity={0.8}
            lineHeight={1}
            //fontWeight="bold"
            textAlign="left"
            /* The name repeats the field above it, so the two share one CMS
               value — a pre-existing bug, and renaming the field now would
               orphan whatever has already been published under this name. The
               catalogue key is its own, because the two defaults are two
               different sentences and each locale needs both. */
            name="PainsSectionSubheading1"
            defaultValue={intl.formatMessage({
              id: 'PainsSectionFreeCall',
              defaultMessage:
                '<u>Kostenlos und unverbindlich.<br/> Eine Stunde nur für dich.</u>'
            })}
          />
        </Flex>
      </Container>
    </Flex>
  )
}

export default Pains
