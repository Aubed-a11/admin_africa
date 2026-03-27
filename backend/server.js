import cors from 'cors';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import sequelize from './config/db.js';
import domaineRoutes from './routes/domaines.js';
import formationRoutes from './routes/formations.js';
import memberRoutes from './routes/members.js';
import projectRoutes from './routes/projects.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use(express.urlencoded({ extended: true }));
// Routes
app.use('/projects', projectRoutes);
app.use('/members', memberRoutes);
app.use('/formations', formationRoutes);
app.use('/domaines', domaineRoutes);

// Connexion à MySQL et création des tables
sequelize.authenticate()
  .then(() => {
    console.log('MySQL connecté ✅');
    return sequelize.sync({ alter: true });
  })
  .then(() => {
    console.log('Tables synchronisées avec succès ✅');

    // Vérifier que le dossier uploads existe
    const uploadsDir = path.join(__dirname, 'uploads');
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir);
      console.log('Dossier uploads créé ✅');
    } else {
      console.log('Dossier uploads déjà présent ✅');
    }
  })
  .catch(err => console.error('Erreur MySQL ❌', err));

// Démarrage du serveur
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
  console.log(`Accès aux fichiers uploadés via : http://localhost:${PORT}/uploads/`);
});