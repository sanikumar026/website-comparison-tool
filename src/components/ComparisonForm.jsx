import React from 'react';
import './ComparisonForm.css'; // Optional custom styles

const ComparisonForm = ({ url1, url2, setUrl1, setUrl2, handleCompare }) => {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        handleCompare();
      }}
      className="form-container p-4 rounded shadow-sm"
    >
      <div className="mb-3">
        <label className="form-label">Your Website URL</label>
        <input
          type="text"
          className="form-control"
          placeholder="https://yourwebsite.com"
          value={url1}
          onChange={(e) => setUrl1(e.target.value)}
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Competitor Website URL</label>
        <input
          type="text"
          className="form-control"
          placeholder="https://competitor.com"
          value={url2}
          onChange={(e) => setUrl2(e.target.value)}
        />
      </div>

      <button type="submit" className="btn btn-primary w-100">
        🔍 Compare Websites
      </button>
    </form>
  );
};

export default ComparisonForm;
