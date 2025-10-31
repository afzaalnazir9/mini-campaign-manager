import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CampaignList from './components/CampaignList';
import CreateCampaign from './components/CreateCampaign';
import CampaignStats from './components/CampaignStats';
import Navigation from './components/Navigation';

function App() {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCampaigns = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/campaigns');
      if (!response.ok) {
        throw new Error('Failed to fetch campaigns');
      }
      const data = await response.json();
      setCampaigns(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCampaigns();
  }, []);

  const handleCampaignUpdate = () => {
    fetchCampaigns();
  };

  return (
    <Router>
      <div className="App">
        <div className="max-w-7xl mx-auto px-5">
          <h1 className="mt-5 text-4xl font-bold text-center mb-2">Campaign Manager</h1>
          <Navigation />
          {error && (
            <div className="bg-red-100 text-red-800 p-4 rounded mb-4">
              Error: {error}
            </div>
          )}
          <Routes>
            <Route
              path="/"
              element={<CampaignList campaigns={campaigns} loading={loading} onCampaignUpdate={handleCampaignUpdate} />}
            />
            <Route
              path="/create"
              element={<CreateCampaign onCampaignCreated={handleCampaignUpdate} />}
            />
            <Route
              path="/stats/:id"
              element={<CampaignStats onCampaignUpdate={handleCampaignUpdate} />}
            />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
