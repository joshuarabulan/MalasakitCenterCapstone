const express = require('express');
const { createReportPatient, updateReportPatient, getPatients, updateStatus, deletePatient, createMedicalAssistant, getAllRequests } = require('../controllers/patientController');
const authController = require('../controllers/authController');

const router = express.Router();

router.post('/submit', createReportPatient);
router.post('/update', updateReportPatient);
router.get('/admin', getPatients);
router.post('/admin/update', updateStatus);
router.post('/admin/delete/:id', deletePatient);

router.post('/blah/:id', authController.acceptPatient);

router.post('/save-request', createMedicalAssistant);


module.exports = router;