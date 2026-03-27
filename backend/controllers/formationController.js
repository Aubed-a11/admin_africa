import Formation from '../models/Formation.js';

export const addFormation = async (req, res) => {
  try {
    const { title, description, date } = req.body;
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;

    const formation = await Formation.create({ title, description, date, imageUrl });
    res.json(formation);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur ajout formation' });
  }
};

export const getAllFormations = async (req, res) => {
  try {
    const formations = await Formation.findAll();
    res.json(formations);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur récupération formations' });
  }
};