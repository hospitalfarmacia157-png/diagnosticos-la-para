const Study = require('../models/Study');

exports.getMyStudies = async (req, res) => {
  try {
    const studies = await Study.findByPatientDni(req.user.dni);
    res.json(studies);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};