
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Library from './screens/Library';
import PhotoDetails from './screens/PhotoDetails';
import Albums from './screens/Albums';
import Search from './screens/Search';
import Settings from './screens/Settings';
import BottomNav from './components/BottomNav';

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50 dark:bg-background-dark max-w-md mx-auto shadow-2xl relative overflow-x-hidden">
        <Routes>
          <Route path="/" element={<Library />} />
          <Route path="/photo/:id" element={<PhotoDetails />} />
          <Route path="/albums" element={<Albums />} />
          <Route path="/search" element={<Search />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
        
        {/* Hide nav on photo detail screen for focus */}
        <Routes>
          <Route path="/" element={<BottomNav />} />
          <Route path="/albums" element={<BottomNav />} />
          <Route path="/search" element={<BottomNav />} />
          <Route path="/settings" element={<BottomNav />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
