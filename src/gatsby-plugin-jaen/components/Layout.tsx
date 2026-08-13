import { LayoutProps } from 'jaen';
import { useLocation } from '@reach/router';
import { CMSManagement } from 'gatsby-plugin-jaen';
import AppLayout from '../../components/AppLayout';
import Footer from '../../components/sections/Footer';
import { usePageLocale } from '../../contexts/locale';
import { ContactModalProvider } from '../../services/contact';
import { stripLocalePrefix } from '../../utils/navigation';

const Layout: React.FC<LayoutProps> = ({ children, pageProps }) => {
  const path = useLocation().pathname;
  const { prefix } = usePageLocale();

  const docsPaths = ['/docs'];

  // Docs pages of prefixed locales live under /<locale>/docs, so the locale
  // prefix has to go before the docs paths can match.
  const canonicalPath = stripLocalePrefix(path, prefix);
  const isDocs = docsPaths.some(docsPath => canonicalPath.startsWith(docsPath));

  if (path.startsWith('/admin')) {
    return children;
  }

  return (
    <CMSManagement>
      {/* The provider takes its location from @reach/router itself and has
          never declared, destructured or read a `location` prop, so dropping
          the one v2 passed here changes nothing but the type. */}
      <ContactModalProvider>
        <AppLayout footer={Footer} isDocs={isDocs} path={path}>
          {children}
        </AppLayout>
      </ContactModalProvider>
    </CMSManagement>
  );
};

export default Layout;
