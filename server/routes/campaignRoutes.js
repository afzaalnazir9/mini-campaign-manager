const express = require('express');
const { body } = require('express-validator');
const controller = require('../controllers/campaignController');

const router = express.Router();

const validateCampaign = [
  body('name').notEmpty().withMessage('Name is required'),
  body('description').optional().isString(),
  body('total_budget').isFloat({ min: 0.01 }).withMessage('Total budget must be greater than 0'),
  body('daily_budget').isFloat({ min: 0.01 }).withMessage('Daily budget must be greater than 0'),
  body('cpc').isFloat({ min: 0.01 }).withMessage('CPC must be greater than 0'),
  body('status').optional().isIn(['active', 'paused', 'completed']).withMessage('Invalid status'),
];

router.get('/', controller.listCampaigns);
router.get('/:id', controller.getCampaign);
router.post('/', validateCampaign, controller.createCampaign);
router.put('/:id', validateCampaign, controller.updateCampaign);
router.delete('/:id', controller.deleteCampaign);
router.patch('/:id/toggle-status', controller.toggleStatus);

module.exports = router;