const { Stat, sequelize } = require('../models');

async function getStats(req, res) {
  try {
    const { id } = req.params;
    const results = await Stat.findAll({
      where: { campaign_id: id },
      attributes: [
        [sequelize.fn('DATE', sequelize.col('created_at')), 'date'],
        [sequelize.fn('SUM', sequelize.col('impressions')), 'impressions'],
        [sequelize.fn('SUM', sequelize.col('clicks')), 'clicks'],
        [sequelize.fn('AVG', sequelize.col('ctr')), 'ctr'],
      ],
      group: [sequelize.fn('DATE', sequelize.col('created_at'))],
      order: [[sequelize.literal('date'), 'DESC']],
      limit: 30,
      raw: true,
    });
    res.json(results);
  } catch (err) {
    console.error('Error fetching stats:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
}

async function addStat(req, res) {
  try {
    const { id } = req.params;
    const { impressions, clicks } = req.body;
    const created = await Stat.create({ campaign_id: id, impressions, clicks, ctr: impressions > 0 ? clicks / impressions : 0 });
    res.status(201).json(created);
  } catch (err) {
    console.error('Error adding stats:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
}

module.exports = { getStats, addStat };


