import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import './i18n';

import { Home } from './pages/Home';
import { Publications } from './pages/Publications';
import { Privacy } from './pages/Privacy';
import { TopicPage } from './pages/TopicPage';
import { NotFound } from './pages/NotFound';
import { FatigueLanding } from './pages/FatigueLanding';
import { TOPIC_IDS, topicPath, topicLangs } from './content/slugs';

/** New page -> start at the top (anchor links like /#method keep their own scrolling). */
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export function AppRoutes() {
  return (
    <>
    <ScrollToTop />
    <Routes>
      <Route path="/" element={<Home lang="sk" />} />
      <Route path="/ru" element={<Home lang="ru" />} />
      <Route path="/en" element={<Home lang="en" />} />
      {TOPIC_IDS.flatMap((id) =>
        topicLangs(id).map((lang) => (
          <Route
            key={`${id}-${lang}`}
            path={topicPath(id, lang)}
            element={
              id === 'fatigue' && lang !== 'en' ? <FatigueLanding lang={lang} /> : <TopicPage id={id} lang={lang} />
            }
          />
        ))
      )}
      <Route path="/publications" element={<Publications />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
    </>
  );
}

function App() {
  return (
    <HelmetProvider>
      <AppRoutes />
    </HelmetProvider>
  );
}

export default App;
