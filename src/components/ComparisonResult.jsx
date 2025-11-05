import React from 'react';
import './ComparisonResult.css';
import { FaInfoCircle } from 'react-icons/fa'; // Add this for the info icon

const ComparisonResult = ({ data }) => {
  const { yourSite, competitorSite } = data;

  const formatScore = (score) =>
    score === 'N/A' ? (
      <span className="tooltip-na">
        N/A <FaInfoCircle className="info-icon" />
        <span className="tooltip-text">
          SEO score not returned by Google PageSpeed API.
        </span>
      </span>
    ) : (
      <strong>{score}</strong>
    );

  return (
    <div className="result-box p-4 my-4 rounded shadow-lg bg-light">
      <h3 className="text-center mb-3 text-primary fw-bold">📊 Website Comparison Results</h3>
      <table className="table table-bordered text-center table-hover">
        <thead className="table-dark">
          <tr>
            <th>Metric</th>
            <th>Your Website</th>
            <th>Competitor Website</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>SEO Score</td>
            <td>{formatScore(yourSite.seo)}</td>
            <td>{formatScore(competitorSite.seo)}</td>
          </tr>
          <tr>
            <td>Page Speed</td>
            <td>{formatScore(yourSite.speed)}</td>
            <td>{formatScore(competitorSite.speed)}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default ComparisonResult;
