import { Routes, Route, Link } from 'react-router-dom';
import PromptList from './components/PromptList';
import PromptDetail from './components/PromptDetail';
import AddPrompt from './components/AddPrompt';

function App() {
  return (
    <div className="app-wrapper">
      <nav className="navbar glass">
        <div className="nav-content">
          <Link to="/" className="brand">
            <span className="icon">✨</span> PromptLib
          </Link>
          <div className="nav-links">
            <Link to="/" className="nav-link">Explore</Link>
            <Link to="/add-prompt" className="btn-primary-sm">+ Add Prompt</Link>
          </div>
        </div>
      </nav>
      
      <main className="main-content">
        <Routes>
          <Route path="/" element={<PromptList />} />
          <Route path="/prompts" element={<PromptList />} />
          <Route path="/prompts/:id" element={<PromptDetail />} />
          <Route path="/add-prompt" element={<AddPrompt />} />
        </Routes>
      </main>
      
      <footer className="footer">
        <p>AI Image Prompt Library &copy; 2026. Built with React & Django.</p>
      </footer>
    </div>
  );
}

export default App;
