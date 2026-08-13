import { PageConfig, PageProps } from 'jaen';

import { graphql } from 'gatsby';
import { Box } from '@chakra-ui/react';
import Hero from '../components/sections/Hero';
import Mushroom from '../components/sections/Mushroom';
import Muffin from '../components/sections/Muffin';
import Special from '../components/sections/Special';
import Pains from '../components/sections/Pains';
import Sweets from '../components/sections/Sweets';
import LastCall from '../components/sections/LastCall';
import Customer from '../components/sections/Customer';
import { GoogleMaps } from '../components/GoogleMaps';

const IndexPage: React.FC<PageProps> = () => {
  return (
    <>
      <Hero />
      <Mushroom />
      <Box bg="#dee9ec">
        <Pains />
        <Special />
        <Sweets />
      </Box>
      <Muffin />
      <Customer />
      <Box bg="#dee9ec">
        <LastCall />
      </Box>
      {/* Sterneckstraße 23/20, 9020 Klagenfurt am Wörthersee */}
      <GoogleMaps
        objectFit="cover"
        h="full"
        w="100%"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2740.0340435405824!2d14.295087575992476!3d46.626089555171056!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47707481801f6b21%3A0x8399759ad0778c8f!2sSterneckstra%C3%9Fe%2023%2F20%2C%209020%20Klagenfurt%20am%20W%C3%B6rthersee!5e0!3m2!1sen!2sat!4v1718256423376!5m2!1sen!2sat"
      />
    </>
  );
};

export default IndexPage;

export const pageConfig: PageConfig = {
  label: 'Home Page',
  icon: 'FaHome',
  childTemplates: ['BlogPage']
};

export const query = graphql`
  query ($jaenPageId: String!) {
    ...JaenPageQuery
    allJaenPage {
      nodes {
        ...JaenPageData
        children {
          ...JaenPageData
        }
      }
    }
  }
`;

export { Head } from 'jaen';
