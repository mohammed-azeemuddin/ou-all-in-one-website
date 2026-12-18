import { lazy, Suspense, useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';

import { Footer, Header, PromoPair } from './components/ui';
import Home from './pages/Home';
import { About, Contact, CourseList, Folder, Labs, NotFound, SearchPage, Section, SubjectPage, Terms, Tools, Viewer } from './pages/Pages';
import { loadPrep, prepModule } from './lib/prepLoader';

// The admin page is loaded only when /admin is opened, so visitors never download it.
const Admin = lazy(() => import('./pages/Admin'));
// Guides carry a lot of text, so they are downloaded only when a guide page is opened.
const GuideList = lazy(() => import('./pages/Guides').then((m) => ({ default: m.GuideList })));
const Guide = lazy(() => import('./pages/Guides').then((m) => ({ default: m.Guide })));

/**
 * A placements page. Its code (pages/Prep.jsx) is a separate download: main.jsx waits for it before
 * starting React when a placements page is opened, so it is normally ready here and the page shows at
 * once. After moving here from another page it may take a moment, so a quiet placeholder holds the space.
 */
function Prep({ page }) {
  const [m, setM] = useState(prepModule);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!m) loadPrep().then(setM, () => setFailed(true));
  }, [m]);
  if (m) {
    const Page = m[page];
    return <Page />;
  }
  return (
    <div className="page-loading" aria-busy={!failed}>
      {failed ? <p className="wrap muted">Couldn't load this page. Check your connection and <button type="button" className="btn btn-ghost btn-small" onClick={() => window.location.reload()}>try again</button>.</p> : null}
    </div>
  );
}

export default function App() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0 });
    // A link to a section of another page (…/tcs-nqt#company-mocks): pages load their data after
    // they open, so wait for the section to appear (up to 3 s), then scroll to it.
    if (!hash) return undefined;
    let tries = 0;
    const timer = setInterval(() => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el || ++tries > 30) {
        clearInterval(timer);
        el?.scrollIntoView({ block: 'start' });
      }
    }, 100);
    return () => clearInterval(timer);
  }, [pathname, hash]);
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Header />
      <main id="main" key={pathname} className="page">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/papers" element={<Section section="papers" />} />
          <Route path="/papers/:course" element={<CourseList section="papers" />} />
          <Route path="/papers/:course/:subject" element={<SubjectPage section="papers" />} />
          <Route path="/notes" element={<Section section="notes" />} />
          <Route path="/notes/:course/:subject" element={<SubjectPage section="notes" />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/notes/:course" element={<CourseList section="notes" />} />
          <Route path="/labs" element={<Labs />} />
          <Route path="/placements" element={<Prep page="PrepHub" />} />
          <Route path="/placements/companies" element={<Prep page="PrepCompanies" />} />
          <Route path="/placements/companies/:id" element={<Prep page="PrepCompany" />} />
          <Route path="/placements/companies/:id/practice" element={<Prep page="PrepCompanyPractice" />} />
          <Route path="/placements/companies/:id/practice/:section" element={<Prep page="PrepCompanyPracticeSection" />} />
          <Route path="/placements/companies/:id/practice/:test/:section" element={<Prep page="PrepCompanyPracticeSection" />} />
          <Route path="/placements/companies/:id/mocks" element={<Prep page="PrepCompanyMocks" />} />
          <Route path="/placements/companies/:id/:test" element={<Prep page="PrepCompanyTest" />} />
          <Route path="/placements/mock/:id" element={<Prep page="PrepMock" />} />
          <Route path="/placements/written" element={<Prep page="PrepWrittenHub" />} />
          <Route path="/placements/written/speaking" element={<Prep page="PrepSpeaking" />} />
          <Route path="/placements/written/:task" element={<Prep page="PrepWritten" />} />
          <Route path="/placements/coding" element={<Prep page="PrepCoding" />} />
          <Route path="/placements/interviews" element={<Prep page="PrepInterviews" />} />
          <Route path="/placements/interviews/:company" element={<Prep page="PrepInterviewCompany" />} />
          <Route path="/placements/interview-questions/:subject" element={<Prep page="PrepInterviewSubject" />} />
          <Route path="/placements/coding/papers/:id" element={<Prep page="PrepCodingPaper" />} />
          <Route path="/placements/coding/:id" element={<Prep page="PrepCodingProblem" />} />
          <Route path="/placements/:group" element={<Prep page="PrepGroup" />} />
          <Route path="/placements/:group/:topic" element={<Prep page="PrepTopic" />} />
          <Route path="/tools" element={<Tools />} />
          <Route path="/guides" element={<Suspense fallback={null}><GuideList /></Suspense>} />
          <Route path="/guides/:id" element={<Suspense fallback={null}><Guide /></Suspense>} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/admin" element={<Suspense fallback={null}><Admin /></Suspense>} />
          <Route path="/view/:id" element={<Viewer />} />
          <Route path="/folder/:id" element={<Folder />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {pathname.startsWith('/view/') || pathname.startsWith('/admin') ? null : (
        <div className="wrap promo-strip"><PromoPair place="site-footer" /></div>
      )}
      {pathname.startsWith('/view/') ? null : <Footer />}
    </>
  );
}
