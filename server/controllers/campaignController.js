const { Campaign, Stat, sequelize } = require('../models');
const { validationResult } = require('express-validator');

const calculateAIScore = (ctr, clicks, totalBudget) => {
  const ctrScore = Number(ctr || 0) * 0.7;
  const budgetEfficiency = (Number(clicks || 0) / Math.max(Number(totalBudget || 0.0001), 0.0001)) * 0.3;
  return Math.round((ctrScore + budgetEfficiency) * 100) / 100;
};

async function listCampaigns(req, res) {
  try {
    const campaigns = await Campaign.findAll({
      include: [{ model: Stat, as: 'stats', attributes: [] }],
      attributes: {
        include: [
          [sequelize.fn('COALESCE', sequelize.fn('SUM', sequelize.col('stats.impressions')), 0), 'impressions'],
          [sequelize.fn('COALESCE', sequelize.fn('SUM', sequelize.col('stats.clicks')), 0), 'clicks'],
          [sequelize.fn('COALESCE', sequelize.fn('AVG', sequelize.col('stats.ctr')), 0), 'ctr'],
        ],
      },
      group: ['Campaign.id'],
      order: [['created_at', 'DESC']],
      subQuery: false,
    });

    const result = campaigns.map((c) => {
      const data = c.get({ plain: true });
      return {
        ...data,
        ai_quality_score: calculateAIScore(data.ctr, data.clicks, data.total_budget),
      };
    });

    res.json(result);
  } catch (err) {
    console.error('Error fetching campaigns:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
}

async function getCampaign(req, res) {
  try {
    const { id } = req.params;
    const campaign = await Campaign.findOne({
      where: { id },
      include: [{ model: Stat, as: 'stats', attributes: [] }],
      attributes: {
        include: [
          [sequelize.fn('COALESCE', sequelize.fn('SUM', sequelize.col('stats.impressions')), 0), 'impressions'],
          [sequelize.fn('COALESCE', sequelize.fn('SUM', sequelize.col('stats.clicks')), 0), 'clicks'],
          [sequelize.fn('COALESCE', sequelize.fn('AVG', sequelize.col('stats.ctr')), 0), 'ctr'],
        ],
      },
      group: ['Campaign.id'],
      subQuery: false,
    });

    if (!campaign) return res.status(404).json({ error: 'Campaign not found' });

    const data = campaign.get({ plain: true });
    data.ai_quality_score = calculateAIScore(data.ctr, data.clicks, data.total_budget);
    res.json(data);
  } catch (err) {
    console.error('Error fetching campaign:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
}

async function createCampaign(req, res) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { name, description, total_budget, daily_budget, cpc, status = 'active' } = req.body;
    const created = await Campaign.create({ name, description, total_budget, daily_budget, cpc, status });
    res.status(201).json(created);
  } catch (err) {
    console.error('Error creating campaign:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
}

async function updateCampaign(req, res) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { id } = req.params;
    const { name, description, total_budget, daily_budget, cpc, status } = req.body;
    const [count, rows] = await Campaign.update(
      { name, description, total_budget, daily_budget, cpc, status },
      { where: { id }, returning: true }
    );
    if (!count) return res.status(404).json({ error: 'Campaign not found' });
    res.json(rows[0]);
  } catch (err) {
    console.error('Error updating campaign:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
}

async function deleteCampaign(req, res) {
  try {
    const { id } = req.params;
    const count = await Campaign.destroy({ where: { id } });
    if (!count) return res.status(404).json({ error: 'Campaign not found' });
    res.json({ message: 'Campaign deleted successfully' });
  } catch (err) {
    console.error('Error deleting campaign:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
}

async function toggleStatus(req, res) {
  try {
    const { id } = req.params;
    const campaign = await Campaign.findByPk(id);
    if (!campaign) return res.status(404).json({ error: 'Campaign not found' });

    const nextStatus = campaign.status === 'active' ? 'paused' : campaign.status === 'paused' ? 'active' : campaign.status;
    campaign.status = nextStatus;
    await campaign.save();
    res.json(campaign);
  } catch (err) {
    console.error('Error toggling campaign status:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
}

module.exports = {
  listCampaigns,
  getCampaign,
  createCampaign,
  updateCampaign,
  deleteCampaign,
  toggleStatus,
};


