import React, { useCallback, useEffect, useMemo } from 'react';
import {
  Navigate,
  NavigationType,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useNavigationType,
} from 'react-router-dom';
import { CssBaseline, ThemeProvider } from '@mui/material';
import theme from './theme';
import { FollowedLinkContext } from './content/useScrollToHash';
import { LangContext } from './i18n/useLangContext';
import { detectPreferredLocale } from './i18n/translations';
import { SupportedLanguages } from './i18n/translations.type';
import { localizePath, splitLocalePath } from './i18n/localePath';
import { HTML_LANG } from './seo/site';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import WizardPage from './pages/WizardPage';
import LoadingPage from './pages/LoadingPage';
import ResultPage from './pages/ResultPage';
import TypesPage from './pages/TypesPage';
import LearnPage from './pages/LearnPage';
import GuidePage from './pages/GuidePage';
import VideosPage from './pages/VideosPage';
import VideoPage from './pages/VideoPage';
import NewsPage from './pages/NewsPage';
import GlossaryPage from './pages/GlossaryPage';
import CommunityPage from './pages/CommunityPage';

/** Must be rendered inside a router: BrowserRouter here, StaticRouter at build time. */
export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const followedLink = useNavigationType() !== NavigationType.Pop;
  const { lang, path } = splitLocalePath(location.pathname);

  const setLang = useCallback(
    (next: SupportedLanguages) => {
      const params = new URLSearchParams(location.search);
      params.delete('lang');
      navigate(
        {
          pathname: localizePath(path, next),
          search: params.toString(),
          hash: location.hash,
        },
        { replace: true, state: location.state },
      );
    },
    [location, navigate, path],
  );
  const langContextValue = useMemo(() => ({ lang, setLang }), [lang, setLang]);

  // Only on arrival: afterwards the URL alone decides the language.
  useEffect(() => {
    const preferred = detectPreferredLocale(lang);
    if (preferred !== lang) setLang(preferred);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[lang];
    // ~100 KB of @font-face rules each, so English visitors never download them.
    if (lang === 'zh') import('@fontsource/noto-sans-sc/900.css');
    if (lang === 'zh-hant') import('@fontsource/noto-sans-tc/900.css');
  }, [lang]);

  // Type tiles sit far down the page, so a new page must not inherit their scroll
  // position. Going back, or changing language, keeps it. Pages with anchors scroll
  // to them on their own, once their content is there.
  useEffect(() => {
    if (followedLink && !location.hash) window.scrollTo(0, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <LangContext.Provider value={langContextValue}>
        <Layout>
          <FollowedLinkContext.Provider value={followedLink}>
            {/* Matching the language-neutral path keeps one route table, and keeps
                page state (e.g. quiz answers) when the language changes. */}
            <Routes location={{ ...location, pathname: path }}>
              <Route path="/" element={<HomePage />} />
              <Route path="/test" element={<WizardPage />} />
              <Route path="/types" element={<TypesPage />} />
              <Route path="/loading/:typeCode" element={<LoadingPage />} />
              <Route path="/result/:typeCode" element={<ResultPage />} />
              <Route path="/learn" element={<LearnPage />} />
              <Route path="/learn/:slug" element={<GuidePage />} />
              <Route path="/videos" element={<VideosPage />} />
              <Route path="/videos/:slug" element={<VideoPage />} />
              <Route path="/news" element={<NewsPage />} />
              <Route path="/glossary" element={<GlossaryPage />} />
              <Route path="/community" element={<CommunityPage />} />
              <Route
                path="*"
                element={<Navigate to={localizePath('/', lang)} replace />}
              />
            </Routes>
          </FollowedLinkContext.Provider>
        </Layout>
      </LangContext.Provider>
    </ThemeProvider>
  );
}
