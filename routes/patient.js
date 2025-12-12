const express = require('express');
const router = express.Router();
const { auth, patientOnly } = require('../middleware/auth');
const { getMyStudies } = require('../controllers/patientController');

router.use(auth);
router.use(patientOnly);

router.get('/studies', getMyStudies);

module.exports = router;