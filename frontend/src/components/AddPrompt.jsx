import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { createPrompt } from '../api';

function AddPrompt() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ title: '', content: '', complexity: 1 });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  const validate = () => {
    const newErrors = {};
    if (!formData.title || formData.title.length < 3) newErrors.title = 'Title must be at least 3 characters.';
    if (!formData.content || formData.content.length < 20) newErrors.content = 'Content must be at least 20 characters.';
    if (formData.complexity < 1 || formData.complexity > 10) newErrors.complexity = 'Complexity must be between 1 and 10.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    
    setLoading(true);
    setServerError('');
    try {
      await createPrompt(formData);
      navigate('/prompts');
    } catch (err) {
      setServerError(err.response?.data?.error || 'An error occurred while saving.');
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="form-container">
      <Link to="/prompts" className="back-link">← Cancel</Link>
      
      <div className="form-card">
        <h1>Create New Prompt</h1>
        <p className="subtitle">Share your magical incantation with the world</p>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Title</label>
            <input 
              id="title" name="title" type="text" 
              placeholder="e.g. Cyberpunk Neon Cityscape"
              value={formData.title} onChange={handleChange}
              className={errors.title ? 'is-invalid' : ''}
            />
            {errors.title && <div className="error-msg">{errors.title}</div>}
          </div>

          <div className="form-group">
            <label htmlFor="content">Prompt Content</label>
            <textarea 
              id="content" name="content" rows="6" 
              placeholder="Detailed description of your AI prompt..."
              value={formData.content} onChange={handleChange}
              className={errors.content ? 'is-invalid' : ''}
            ></textarea>
            {errors.content && <div className="error-msg">{errors.content}</div>}
          </div>

          <div className="form-group">
            <label htmlFor="complexity">Complexity (1-10)</label>
            <input 
              id="complexity" name="complexity" type="number" min="1" max="10"
              value={formData.complexity} onChange={handleChange}
              className={errors.complexity ? 'is-invalid' : ''}
            />
            {errors.complexity && <div className="error-msg">{errors.complexity}</div>}
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-primary btn-submit" disabled={loading}>
              {loading ? 'Saving...' : 'Save Prompt'}
            </button>
          </div>
          
          {serverError && <div className="server-error">{serverError}</div>}
        </form>
      </div>
    </div>
  );
}

export default AddPrompt;
