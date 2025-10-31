import React from 'react';
import { Link } from 'react-router-dom';

const CampaignList = ({ campaigns, loading, onCampaignUpdate }) => {

  const handleToggleStatus = async (campaignId) => {
    try {
      const response = await fetch(`/api/campaigns/${campaignId}/toggle-status`, {
        method: 'PATCH',
      });

      if (!response.ok) {
        throw new Error('Failed to toggle campaign status');
      }

      onCampaignUpdate();
    } catch (error) {
      console.error('Error toggling campaign status:', error);
      alert('Failed to update campaign status');
    }
  };

  const handleDelete = async (campaignId) => {
    if (!window.confirm('Are you sure you want to delete this campaign?')) {
      return;
    }

    try {
      const response = await fetch(`/api/campaigns/${campaignId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete campaign');
      }

      onCampaignUpdate();
    } catch (error) {
      console.error('Error deleting campaign:', error);
      alert('Failed to delete campaign');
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

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'active':
        return 'status-badge status-active';
      case 'paused':
        return 'status-badge status-paused';
      case 'completed':
        return 'status-badge status-completed';
      default:
        return 'status-badge';
    }
  };

  if (loading) {
    return <div className="text-center py-8 text-gray-600">Loading campaigns...</div>;
  }

  return (
    <div>
      <div className="card">
        <h2 className="text-2xl font-bold mb-4">All Campaigns</h2>

        {campaigns.length === 0 ? (
          <div className="text-center py-8 text-gray-600">
            <p>No campaigns found. <Link to="/create" className="text-primary-500 hover:text-primary-600 font-medium">Create your first campaign</Link></p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse mt-4">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Status</th>
                  <th>Total Budget</th>
                  <th>Daily Budget</th>
                  <th>CPC</th>
                  <th>Impressions</th>
                  <th>Clicks</th>
                  <th>CTR</th>
                  <th>AI Quality Score</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {campaigns.map((campaign) => (
                  <tr key={campaign.id}>
                    <td>
                      <div>
                        <strong className="font-semibold">{campaign.name}</strong>
                        {campaign.description && (
                          <div className="text-sm text-gray-600 mt-1">
                            {campaign.description}
                          </div>
                        )}
                      </div>
                    </td>
                    <td>
                      <span className={getStatusBadgeClass(campaign.status)}>
                        {campaign.status}
                      </span>
                    </td>
                    <td>{formatCurrency(campaign.total_budget)}</td>
                    <td>{formatCurrency(campaign.daily_budget)}</td>
                    <td>{formatCurrency(campaign.cpc)}</td>
                    <td>{campaign.impressions.toLocaleString()}</td>
                    <td>{campaign.clicks.toLocaleString()}</td>
                    <td>{formatPercentage(campaign.ctr)}</td>
                    <td>
                      <span className="ai-score">
                        {campaign.ai_quality_score}
                      </span>
                    </td>
                    <td>
                      <div className="flex gap-2 flex-wrap">
                        <button className={`btn btn-sm ${campaign.status === 'active' ? 'btn-warning' : 'btn-success'}`}
                          onClick={() => handleToggleStatus(campaign.id)}
                        >
                          {campaign.status === 'active' ? 'Pause' : 'Resume'}
                        </button>
                        <Link to={`/stats/${campaign.id}`} className="btn btn-sm btn-primary">Stats</Link>
                        <button className="btn btn-sm btn-danger" onClick={() => handleDelete(campaign.id)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default CampaignList;
