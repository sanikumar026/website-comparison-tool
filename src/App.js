import React, { useState } from 'react';
import './App.css';
import ComparisonForm from './components/ComparisonForm';
import ComparisonResult from './components/ComparisonResult';
import ComparisonChart from './components/ComparisonChart';
import DownloadPDF from './components/DownloadPDF';
// src/index.js or src/App.js
import './global.css';
import { fetchPageSpeedData } from './utils/fetchPageSpeedData'; // Utility to fetch real data

const API_KEY = 'AIzaSyDqWki3tDwkfLd0hItSlvYymKegNF9jBJE'; // ✅ Your actual API Key

function App() {
  const [url1, setUrl1] = useState('');
  const [url2, setUrl2] = useState('');
  const [comparisonData, setComparisonData] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCompare = async () => {
    if (!url1 || !url2) {
      alert("⚠️ Please enter both website URLs before comparing.");
      return;
    }

    // Validate https://
    if (!url1.startsWith("https://") || !url2.startsWith("https://")) {
      alert("❗ Please enter full URLs starting with https://");
      return;
    }

    setLoading(true);
    try {
      const yourSiteData = await fetchPageSpeedData(url1, API_KEY);
      const competitorSiteData = await fetchPageSpeedData(url2, API_KEY);

      setComparisonData({
        yourSite: yourSiteData,
        competitorSite: competitorSiteData,
      });
    } catch (error) {
      console.error("Error comparing websites:", error);
      alert("❌ Failed to fetch data. Please check the URLs or try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
  <h1 className="text-center my-4">🌐 Website Comparison Tool</h1>
  <ComparisonForm
    url1={url1}
    url2={url2}
    setUrl1={setUrl1}
    setUrl2={setUrl2}
    handleCompare={handleCompare}
  />

  {loading && <p className="text-center mt-4">Loading...</p>}

  {comparisonData && !loading && (
    <div id="report-section" className="mt-4">
      <ComparisonResult data={comparisonData} />
      <ComparisonChart data={comparisonData} />
      <DownloadPDF />
    </div>
  )}
</div>
   
  );
}

export default App;
