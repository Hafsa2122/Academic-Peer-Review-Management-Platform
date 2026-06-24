import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
// Author pages
import AuthorDashboard from './pages/author/AuthorDashboard';
import SubmitManuscript from './pages/author/SubmitManuscript';
import { SubmissionHistory, RevisionRequests, DecisionLetters, AuthorProfile } from './pages/author/AuthorPages';

// Editor pages
import EditorDashboard from './pages/editor/EditorDashboard';
import { SubmissionQueue, AssignReviewers, Analytics, Settings, DecisionLetterGenerator, ReviewFormBuilder } from './pages/editor/EditorPages';

// Reviewer pages
import { ReviewerDashboard, AssignedReviews, ReviewForm, ReviewerProfile } from './pages/reviewer/ReviewerPages';

// Static pages
import { Documentation, ApiReference, MigrationGuide, Support, About, Blog, Careers, Contact } from './pages/StaticPages';

import Landing from './pages/Landing';

// Scroll to top / hash handler
function ScrollHandler() {
  const location = useLocation();
  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [location.pathname, location.hash]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollHandler />
      <Routes>
        <Route path="/" element={<Landing />} />
        {/* Author Routes */}
        <Route path="/author/dashboard" element={<AuthorDashboard />} />
        <Route path="/author/submit" element={<SubmitManuscript />} />
        <Route path="/author/history" element={<SubmissionHistory />} />
        <Route path="/author/revisions" element={<RevisionRequests />} />
        <Route path="/author/decisions" element={<DecisionLetters />} />
        <Route path="/author/profile" element={<AuthorProfile />} />

        {/* Editor Routes */}
        <Route path="/editor/dashboard" element={<EditorDashboard />} />
        <Route path="/editor/queue" element={<SubmissionQueue />} />
        <Route path="/editor/assign" element={<AssignReviewers />} />
        <Route path="/editor/analytics" element={<Analytics />} />
        <Route path="/editor/letters" element={<DecisionLetterGenerator />} />
        <Route path="/editor/forms" element={<ReviewFormBuilder />} />
        <Route path="/editor/settings" element={<Settings />} />

        {/* Reviewer Routes */}
        <Route path="/reviewer/dashboard" element={<ReviewerDashboard />} />
        <Route path="/reviewer/assigned" element={<AssignedReviews />} />
        <Route path="/reviewer/review/:id" element={<ReviewForm />} />
        <Route path="/reviewer/profile" element={<ReviewerProfile />} />

        {/* Static / Footer Routes */}
        <Route path="/docs" element={<Documentation />} />
        <Route path="/api" element={<ApiReference />} />
        <Route path="/migration" element={<MigrationGuide />} />
        <Route path="/support" element={<Support />} />
        <Route path="/about" element={<About />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/contact" element={<Contact />} />

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/author/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
