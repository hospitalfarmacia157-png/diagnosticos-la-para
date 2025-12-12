const express = require('express');
const router = express.Router();
const { auth, adminOnly } = require('../middleware/auth');
const {
  createPatient,
  getPatients,
  createStudy,
  getStudies,
  updateStudy,
  deleteStudy
} = require('../controllers/adminController');

router.use(auth);
router.use(adminOnly);

router.post('/patients', createPatient);
router.get('/patients', getPatients);
router.post('/studies', createStudy);
router.get('/studies', getStudies);
router.put('/studies/:id', updateStudy);
router.delete('/studies/:id', deleteStudy);

module.exports = router;