const express = require('express');
const router = express.Router();
const settingsController = require('../controllers/settingsController');

router.get('/settings', settingsController.getSettingsPage);
router.post('/settings', settingsController.updateSettings);
router.get('/settings/notifications', settingsController.getNotifications);
router.post('/settings/notifications', settingsController.updateNotifications);

module.exports = router;
