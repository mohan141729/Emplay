import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPrompt } from '../api';

function PromptDetail() {
  const { id } = useParams();
  const [prompt, setPrompt] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getPrompt(id)
      .then(data => setPrompt(data))
      .catch(err => setError("Failed to load the prompt."));
  }, [id]);

  const getComplexityClass = (level) => {
    if (level <= 3) return 'badge-low';
    if (level <= 7) return 'badge-med';
    return 'badge-high';
  };

  const copyContent = () => {
    if (prompt && prompt.content) {
      navigator.clipboard.writeText(prompt.content);
      alert('Prompt copied to clipboard!');
    }
  };

  if (error) {
    return (
      <div className="error-state">
        <h2>Oops!</h2>
        <p>{error}</p>
        <Link to="/prompts" className="btn-primary">Go Home</Link>
      </div>
    );
  }

  if (!prompt) {
    return <div className="loading-state"><div className="spinner"></div><p>Loading prompt...</p></div>;
  }

  return (
    <div className="detail-container">
      <Link to="/prompts" className="back-link">← Back to Prompts</Link>
      
      <div className="detail-card">
        <div className="stats-row">
          <span className="view-count">👁 {prompt.view_count || 1} views</span>
          <span className={`badge ${getComplexityClass(prompt.complexity)}`}>
            Complexity: {prompt.complexity}/10
          </span>
        </div>
        
        <h1 className="detail-title">{prompt.title}</h1>
        <p className="detail-date">Added on {new Date(prompt.created_at).toLocaleDateString()}</p>
        
        <div className="content-box">
          <pre>{prompt.content}</pre>
          <button className="copy-btn" onClick={copyContent}>Copy Prompt</button>
        </div>
      </div>
    </div>
  );
}

export default PromptDetail;
