const User = require('../models/User');
const Study = require('../models/Study');

exports.createPatient = async (req, res) => {
  try {
    const patient = await User.create({ ...req.body, rol: 'paciente' });
    res.status(201).json(patient);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getPatients = async (req, res) => {
  try {
    const patients = await User.findAllPatients();
    res.json(patients);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createStudy = async (req, res) => {
  try {
    const study = await Study.create(req.body);
    res.status(201).json(study);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getStudies = async (req, res) => {
  try {
    const studies = await Study.findAll();
    res.json(studies);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateStudy = async (req, res) => {
  try {
    const study = await Study.update(req.params.id, req.body);
    res.json(study);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteStudy = async (req, res) => {
  try {
    await Study.delete(req.params.id);
    res.json({ message: 'Study deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};