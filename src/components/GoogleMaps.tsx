import { Alert, Box, BoxProps, Center, Heading, Link, Spinner, Text, chakra } from '@chakra-ui/react';
  import {useCookieConsentContext} from 'jaen'
  import {useEffect, useState} from 'react'
  import {useIntl} from 'react-intl'
  // import {useCookieConsent} from '@jaenjs/jaen'

  export interface GoogleMapsProps extends BoxProps {
    src: string
  }
  
  export const GoogleMaps = ({src, ...props}: GoogleMapsProps) => {
    const [isMounted, setIsMounted] = useState(false)

    const intl = useIntl()
    const cc = useCookieConsentContext()
  
    useEffect(() => {
      setIsMounted(true)
    }, [])
  
    const handleAccept = () => {
      if (!cc) throw new Error('CookieConsentContext is not initialized')
  
      cc.accept('analytics')
  
      setMapsEnabled(true)
    }
  
    const [mapsEnabled, setMapsEnabled] = useState(false)
  
    useEffect(() => {
      if (cc) {
        const analyticsEnabled = cc.allowedCategory('analytics')
  
        setMapsEnabled(analyticsEnabled)
      }
    }, [cc])
  
    if (!isMounted) {
      return (
        <Center boxSize="full" bg="gray.200">
          <Spinner />
        </Center>
      )
    }
  
    if (mapsEnabled === false) {
      return (
        <Alert.Root
          h="full"
          status="warning"
          variant="subtle"
          flexDirection="column"
          alignItems="center"
          justifyContent="center"
          textAlign="center">
          <Spinner />
          <Alert.Title mt={4} mb={1} fontSize="lg">
            {intl.formatMessage({
              id: 'MapsUnavailable',
              defaultMessage: 'Google Maps ist nicht verfügbar'
            })}
          </Alert.Title>
          <Alert.Description maxWidth="sm">
            {/* The sentence below has no key in src/locales/messages.ts and so
                stays German in every locale. Reported rather than invented. */}
            Bitte aktivieren Sie Cookies, um Google Maps anzuzeigen.{' '}
            {/* variant="link" named a Button variant, not a Link one, so v2
                matched nothing and drew the bare link. v3's default `plain` is
                that same look here: it only sets `color: inherit`, so the text
                keeps coming from the description. */}
            {/* as="button", because it is one. Without an href Chakra renders a
                bare <a>, which no keyboard reaches: an anchor without href is
                not focusable and does not fire on Enter. The element performs
                an action, it does not navigate. The link recipe still paints
                it, so nothing changes visually. */}
            <Link as="button" type="button" onClick={handleAccept}>
              {intl.formatMessage({
                id: 'MapsEnableCookies',
                defaultMessage: 'Analyse Cookies aktivieren'
              })}
            </Link>
          </Alert.Description>
        </Alert.Root>
      );
    }
  
    return (
      <Box {...props} bg="gray.200" overflow={"hidden"}>
        {/* 600px, spelled out. v2 appended the unit to any bare number that was
            not a scale key; v3 passes it through, and `height: 600` is invalid,
            so the iframe collapsed to the height of its own content. */}
        <chakra.iframe
          src={src}
          w="calc(100% + 4px)"
          h="600px"
          m="-2px"
        />
      </Box>
    )
  }