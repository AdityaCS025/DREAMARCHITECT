/**
 * RoomInput Component
 * Text input form for room descriptions
 */
import React, { useState } from 'react';
import './RoomInput.css';

const EXAMPLE_PROMPTS = [
  "cozy modern living room with gray sofa, wooden coffee table, and warm ambient lighting",
  "minimalist bedroom with a queen bed, nightstand, and large window",
  "industrial office with metal desk, bookshelf, and overhead lighting",
  "cozy reading nook with armchair, small table, and floor lamp",
];

function RoomInput({ onGenerate, isLoading }) {
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (description.trim().length < 10) {
      setError('Please provide a more detailed description (at least 10 characters)');
      return;
    }
    
    setError('');
    onGenerate(description);
  };

  const handleExampleClick = (example) => {
    setDescription(example);
    setError('');
  };

  return (
    <div className="room-input-container">
      <h1>🏗️ DreamArchitect</h1>
      <p className="subtitle">Transform room descriptions into 3D models</p>

      <form onSubmit={handleSubmit} className="input-form">
        <div className="input-group">
          <label htmlFor="description">Describe your dream room:</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g., cozy modern living room with gray sofa, wooden coffee table, and warm ambient lighting"
            rows={4}
            disabled={isLoading}
            className={error ? 'error' : ''}
          />
          {error && <span className="error-message">{error}</span>}
        </div>

        <button 
          type="submit" 
          disabled={isLoading || description.trim().length < 10}
          className="generate-btn"
        >
          {isLoading ? (
            <>
              <span className="spinner"></span>
              Generating...
            </>
          ) : (
            'Generate 3D Room'
          )}
        </button>
      </form>

      <div className="examples">
        <p className="examples-title">Try these examples:</p>
        <div className="example-buttons">
          {EXAMPLE_PROMPTS.map((prompt, index) => (
            <button
              key={index}
              onClick={() => handleExampleClick(prompt)}
              disabled={isLoading}
              className="example-btn"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default RoomInput;
