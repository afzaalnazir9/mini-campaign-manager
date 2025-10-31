import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const CampaignStats = ({ onCampaignUpdate }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [campaign, setCampaign] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCampaignData();
  }, [id]);

  const fetchCampaignData = async () => {
    try {
      setLoading(true);
      
      const campaignResponse = await fetch(`/api/campaigns/${id}`);
      if (!campaignResponse.ok) {
        throw new Error('Campaign not found');
      }
      
      const campaignData = await campaignResponse.json();
      setCampaign(campaignData);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async () => {
    try {
      const response = await fetch(`/api/campaigns/${id}/toggle-status`, {
        method: 'PATCH',
      });
      
      if (!response.ok) {
        throw new Error('Failed to toggle campaign status');
      }
      
      const updatedCampaign = await response.json();
      setCampaign(updatedCampaign);
      onCampaignUpdate();
    } catch (error) {
      console.error('Error :>> ', error);
      alert('Failed to update campaign status');
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const formatPercentage = (value) => {
    return `${(value * 100).toFixed(2)}%`;
  };

  if (loading) {
    return <div className="text-center py-8 text-gray-600">Loading campaign stats...</div>
  }

  if (error) {
    return (
      <div className="error">
        <h3>Error</h3>
        <p>{error}</p>
        <button className="btn btn-primary" onClick={() => navigate('/')}>
          Back to Campaigns
        </button>
      </div>
    );
  }

  if (!campaign) {
    return <div className="text-center py-8 text-gray-600">Campaign not found</div>;
  }

  return (
    <div>
      <div className="card">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-3xl font-bold">{campaign.name}</h2>
            {campaign.description && (
              <p className="text-gray-600 mt-2">{campaign.description}</p>
            )}
          </div>
          <button
            className={`btn ${campaign.status === 'active' ? 'btn-warning' : 'btn-success'}`}
            onClick={handleToggleStatus}
          >
            {campaign.status === 'active' ? 'Pause Campaign' : 'Resume Campaign'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-3xl font-bold">
              {formatCurrency(campaign.total_budget)}
            </div>
            <div className="text-gray-600">Total Budget</div>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-3xl font-bold">
              {formatCurrency(campaign.daily_budget)}
            </div>
            <div className="text-gray-600">Daily Budget</div>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-3xl font-bold">
              {formatCurrency(campaign.cpc)}
            </div>
            <div className="text-gray-600">Cost Per Click</div>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-3xl font-bold">
              {campaign.ai_quality_score}
            </div>
            <div className="text-gray-600">AI Quality Score</div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold">
              {campaign?.impressions?.toLocaleString()}
            </div>
            <div className="text-gray-600">Total Impressions</div>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold">
              {campaign?.clicks?.toLocaleString()}
            </div>
            <div className="text-gray-600">Total Clicks</div>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold">
              {formatPercentage(campaign.ctr)}
            </div>
            <div className="text-gray-600">Click-Through Rate</div>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold">
              <span className={`px-2 py-1 rounded-full text-xs font-medium uppercase ${campaign.status === 'active' ? 'status-active' : campaign.status === 'paused' ? 'status-paused' : 'status-completed'}`}>
                {campaign.status}
              </span>
            </div>
            <div className="text-gray-600">Status</div>
          </div>
        </div>
      </div>
      <div className="mt-8">
        <button className="btn btn-primary" onClick={() => navigate('/')}>
          Back to Campaigns
        </button>
      </div>
    </div>
  );
};

export default CampaignStats;
