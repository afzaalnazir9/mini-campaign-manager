import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CreateCampaign = ({ onCampaignCreated }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    total_budget: '',
    daily_budget: '',
    cpc: '',
    status: 'active'
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Campaign name is required';
    }

    if (!formData.total_budget || parseFloat(formData.total_budget) <= 0) {
      newErrors.total_budget = 'Total budget must be greater than 0';
    }

    if (!formData.daily_budget || parseFloat(formData.daily_budget) <= 0) {
      newErrors.daily_budget = 'Daily budget must be greater than 0';
    }

    if (!formData.cpc || parseFloat(formData.cpc) <= 0) {
      newErrors.cpc = 'CPC must be greater than 0';
    }

    if (formData?.total_budget && formData?.daily_budget) {
      if (parseFloat(formData?.daily_budget) > parseFloat(formData?.total_budget)) {
        newErrors.daily_budget = 'Daily budget cannot be greater than total budget';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/campaigns', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          total_budget: parseFloat(formData.total_budget),
          daily_budget: parseFloat(formData.daily_budget),
          cpc: parseFloat(formData.cpc),
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData?.error || 'Failed to create campaign');
      }

      const newCampaign = await response.json();
      console.log('Campaign created :>> ', newCampaign);

      onCampaignCreated();
      navigate('/');
    } catch (error) {
      console.error('Error creating campaign :>>', error);
      setErrors({ submit: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2 className="text-2xl font-bold mb-2">Create New Campaign</h2>

      {errors?.submit && (
        <div className="bg-red-100 text-red-800 p-4 rounded mb-4">{errors?.submit}</div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Campaign Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            className="form-control"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter campaign name"
          />
          {errors?.name && <div className="text-red-500 text-sm mt-1">{errors?.name}</div>}
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            className="form-control"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter campaign description"
            rows="3"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="form-group">
            <label htmlFor="total_budget">Total Budget ($) *</label>
            <input
              type="number"
              id="total_budget"
              name="total_budget"
              className="form-control"
              value={formData.total_budget}
              onChange={handleChange}
              placeholder="0.00"
              step="0.01"
              min="0.01"
            />
            {errors.total_budget && <div className="text-red-500 text-sm mt-1">{errors.total_budget}</div>}
          </div>

          <div className="form-group">
            <label htmlFor="daily_budget">Daily Budget ($) *</label>
            <input
              type="number"
              id="daily_budget"
              name="daily_budget"
              className="form-control"
              value={formData.daily_budget}
              onChange={handleChange}
              placeholder="0.00"
              step="0.01"
              min="0.01"
            />
            {errors?.daily_budget && <div className="text-red-500 text-sm mt-1">{errors?.daily_budget}</div>}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="cpc">Cost Per Click (CPC) ($) *</label>
          <input
            type="number"
            id="cpc"
            name="cpc"
            className="form-control"
            value={formData.cpc}
            onChange={handleChange}
            placeholder="0.00"
            step="0.01"
            min="0.01"
          />
          {errors.cpc && <div className="text-red-500 text-sm mt-1">{errors.cpc}</div>}
        </div>

        <div className="form-group">
          <label htmlFor="status">Status</label>
          <select
            id="status"
            name="status"
            className="form-control"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="active">Active</option>
            <option value="paused">Paused</option>
          </select>
        </div>

        <div className="flex gap-4 mt-6">
          <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Creating...' : 'Create Campaign'}</button>
          <button type="button" className="btn bg-gray-500 text-white hover:bg-gray-600" onClick={() => navigate('/')}>Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default CreateCampaign;
