import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getPrompts } from '../api';

function PromptList() {
  const [prompts, setPrompts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPrompts().then(data => {
      setPrompts(data);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, []);

  const getComplexityClass = (level) => {
    if (level <= 3) return 'badge-low';
    if (level <= 7) return 'badge-med';
    return 'badge-high';
  };

  if (loading) return <div className="loading-state"><div className="spinner"></div><p>Loading...</p></div>;

  return (
    <div className="list-container">
      <header className="header">
        <h1>AI Prompt Library</h1>
        <Link to="/add-prompt" className="btn-primary">+ New Prompt</Link>
      </header>

      <div className="prompt-grid">
        {prompts.map(prompt => (
          <div className="prompt-card" key={prompt.id}>
            <div className="card-content">
              <h2 className="title">{prompt.title}</h2>
              <div className="meta">
                <span className={`badge ${getComplexityClass(prompt.complexity)}`}>
                  Level {prompt.complexity}
                </span>
                <span className="date">{new Date(prompt.created_at).toLocaleDateString()}</span>
              </div>
              <Link to={`/prompts/${prompt.id}`} className="view-btn">View Details</Link>
            </div>
          </div>
        ))}
      </div>
      
      {prompts.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">✨</div>
          <p>No prompts found. Be the first to add one!</p>
        </div>
      )}
    </div>
  );
}

export default PromptList;
