import {
  Image,
  Box,
  Flex,
  Container,
  Heading,
  Text,
  GridItem,
  Grid,
  HStack,
  Center,
  Button,
} from '@chakra-ui/react';
import { Field, Head } from 'jaen'
import { useIntl } from 'react-intl';
import { useContactModal } from '../../services/contact';

const Sweets = () => {
  const intl = useIntl();
  const contactModal = useContactModal()

  const onContactClick = () => {
    contactModal.onOpen({
      meta: {}
    })
  };

  return (
    <Flex
      as="section"
      flexDir={{ base: 'column-reverse', lg: 'row' }}
      w={"full"}
      borderRadius="2xl"
      //mb={{ base: '0', lg: '16' }}
      position="relative"
      overflow={{ base: 'hidden', lg: 'visible' }}
      px={0}
      pb={{ base: '16', lg: '0' }}
      pt={16}
      zIndex={0}>
      <Container
        maxW="2xl"
      >
        {/* <Field.Text
          as={Heading}
          variant="cursive"
          mb="8"
          size={{ base: 'sm', lg: 'md' }}
          style={{ animationDelay: '300ms' }}
          fontWeight="500"
          //textTransform="uppercase"
          lineHeight="1.5em"
          //letterSpacing="4.2px"
          textAlign="left"
          name="SweetsSectionHeading1"
          defaultValue="Jeder Mensch ist einzigartig."
        /> */}
        <Field.Text
          //mt={{ base: '20 !important', md: '0' }}
          my="8"
          as={Heading}
          fontSize={{ base: '3xl', lg: '4xl' }}
          lineHeight={1}
          //fontWeight="bold"
          textAlign="left"
          name="SweetsSectionHeading2"
          defaultValue={intl.formatMessage({
            id: 'SweetsSectionHeading2',
            defaultMessage:
              'Du liebst Süßigkeiten, genießt gelegentlich frittierte Speisen und findest es schwer, auf etwas zu verzichten?'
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
          name="SweetsSectionSubheading1"
          defaultValue={intl.formatMessage({
            id: 'SweetsSectionSubheading1',
            defaultMessage:
              '<b>Deine Ernährung sollte deine Vorlieben berücksichtigen.</b>\n<br/><br/>\nAuch die Bedürfnisse deiner Partnerin, deines Partners oder deiner Kinder sind wichtig für deine Ernährungsplanung.\n<br/><br/>\nOb du beruflich oft unterwegs bist und häufig außer Haus isst oder es vorziehst, selbst zu kochen und deine Mahlzeiten daheim zuzubereiten – wir gestalten einen Ernährungsplan, der zu deinem Lebensstil passt.'
          })}
        />
        <Button
          onClick={onContactClick}
        >
          {intl.formatMessage({
            id: 'SweetsSectionButton',
            defaultMessage: 'Lernen wir uns kennen'
          })}
        </Button>
      </Container>
      <Image
        //mb="8"
        w={"500px"}
        src="images/sweets-image-1.png"
        alt="grapes"
      />
    </Flex>
  )
}

export default Sweets
