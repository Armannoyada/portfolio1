import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LandingPage } from './pages/LandingPage';
import { DetailPage } from './pages/DetailPage';
import { useStore } from './store/useStore';
import { useEffect } from 'react';

function App() {
  const isDarkMode = useStore((state) => state.isDarkMode);

  useEffect(() => {
    // Apply dark class to html element
    const root = document.documentElement;
    
    if (isDarkMode) {
      root.classList.add('dark');
      root.style.backgroundColor = '#0F1117';
      document.body.style.backgroundColor = '#0F1117';
    } else {
      root.classList.remove('dark');
      root.style.backgroundColor = '#F8FAFF';
      document.body.style.backgroundColor = '#F8FAFF';
    }
  }, [isDarkMode]);

  const bgStyle = isDarkMode 
    ? { background: 'linear-gradient(135deg, #0F1117 0%, #1a1d2e 100%)' }
    : { background: 'linear-gradient(135deg, #F8FAFF 0%, #E8ECFF 100%)' };

  return (
    <div 
      className="min-h-screen transition-all duration-300" 
      style={bgStyle}
    >
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/detail/:category/:id" element={<DetailPage />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
