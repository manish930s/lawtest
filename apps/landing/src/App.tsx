import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Legal } from './pages/Legal';
import { Dashboard } from './pages/Dashboard';
import { RiskReview } from './pages/RiskReview';
// LexAI - AI OS for Law Firms
import { LexAIDashboard } from './pages/LexAIDashboard';
import { LexAIUpload } from './pages/LexAIUpload';
import { LexAIResearch } from './pages/LexAIResearch';
import { LexAIChat } from './pages/LexAIChat';
import { LexAIWorkspace } from './pages/LexAIWorkspace';
import { routes } from './config/routes';
import './styles/globals.css';

function App() {
  return (
    <Router>
      <Routes>
        {/* StartupKavach Landing */}
        <Route path={routes.home} element={<Home />} />
        <Route path={routes.about} element={<About />} />
        <Route path={routes.legal} element={<Legal />} />
        <Route path={routes.dashboard} element={<Dashboard />} />
        <Route path={routes.review} element={<RiskReview />} />
        {/* LexAI - AI OS for Law Firms */}
        <Route path={routes.lexai} element={<LexAIDashboard />} />
        <Route path={routes.lexaiUpload} element={<LexAIUpload />} />
        <Route path={routes.lexaiResearch} element={<LexAIResearch />} />
        <Route path={routes.lexaiChat} element={<LexAIChat />} />
        <Route path={routes.lexaiWorkspace} element={<LexAIWorkspace />} />
      </Routes>
    </Router>
  );
}

export default App;
