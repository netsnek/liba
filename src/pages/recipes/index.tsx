import { PageConfig, PageProps, usePage } from 'jaen';

import { Box, Container } from '@chakra-ui/react';
import { graphql } from 'gatsby';
import { FC } from 'react';
import RecipesHero from '../../components/sections/RecipesHero';
import { useRecipePages } from '../../hooks/use-recipe-pages';
import { useJaenProducts } from '../../hooks/use-products';
import RezepteIndex from '../../components/RezepteIndex';

interface IRecipeIndexProps {
  productIndex: any;
}

const RecipeIndex: FC<IRecipeIndexProps> = ({ productIndex }) => {
  // The media library page carries the images the recipe cards render, and
  // injectMedia is what resolves a field's media id into a node.
  const cmsMediaPage = usePage({
    id: 'JaenPage /cms/media/',
    injectMedia: true
  });

  const { featuredProducts, abcProducts } = useJaenProducts(
    productIndex,
    cmsMediaPage
  );

  return (
    <Box as="section">
      <RezepteIndex
        featuredProducts={featuredProducts}
        abcProducts={abcProducts}
        mt="16"
      />
    </Box>
  );
};

const RecipeIndexPage: React.FC<PageProps> = () => {
  const productIndex = useRecipePages();

  return (
    <>
      <RecipesHero />
      <Container maxW={'7xl'} my="16">
        <RecipeIndex productIndex={productIndex} />
      </Container>
    </>
  );
};

export default RecipeIndexPage;

export const pageConfig: PageConfig = {
  label: 'Recipes',
  icon: 'FaBook',
  withoutJaenFrameStickyHeader: true,
  childTemplates: ['RecipePage'],
  menu: {
    type: 'app',
    order: 200,
    group: 'photonq'
  }
};

export const query = graphql`
  query ($jaenPageId: String!) {
    jaenPage(id: { eq: $jaenPageId }) {
      ...JaenPageData
      childPages {
        ...JaenPageChildrenData
        sections {
          fieldName
          items {
            id
            jaenFields
          }
        }
      }
    }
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
