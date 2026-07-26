import React from 'eact';
import { BrowserRouter as Router, Routes, Route } from 'eact-router-dom';
import Index from './pages/Index';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Index />} />
        {/* Future routes will be added here: /login, /dashboard, /admin, etc. */}
      </Routes>
    </Router>
  );
}

export default App;