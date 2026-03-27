import Member from '../models/Member.js';

export const addMember = async (req, res) => {
  try {
    const { name, role } = req.body;
    const photoUrl = req.file ? `/uploads/${req.file.filename}` : null;

    const member = await Member.create({ name, role, photoUrl });
    res.json(member);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur ajout membre' });
  }
};

export const getAllMembers = async (req, res) => {
  try {
    const members = await Member.findAll();
    res.json(members);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur récupération membres' });
  }
};