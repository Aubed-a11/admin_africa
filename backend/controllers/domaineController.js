import Domaine from '../models/Domaine.js';

export const addDomaine = async (req, res) => {
  try {
    const { name, description } = req.body;
    const domaine = await Domaine.create({ name, description });
    res.json(domaine);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur ajout domaine' });
  }
};

export const getAllDomaines = async (req, res) => {
  try {
    const domaines = await Domaine.findAll();
    res.json(domaines);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur récupération domaines' });
  }
};