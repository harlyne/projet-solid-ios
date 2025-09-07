const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const pool = require('../config/db');
const CronService = require('./services/cronService');

// Chargement des variables d'environnement
dotenv.config();

const app = express();

// Middlewares globaux
app.use(
  cors({
    origin: true, // Autorise toutes les origines en développement
    credentials: true,
  })
);
app.use(bodyParser.json());

// Importation des routes
const adminRoutes = require('./routes/admin.routes');
const absenceRoutes = require('./routes/absence.routes');
const coursRoutes = require('./routes/cours.routes');
const etudiantRoutes = require('./routes/etudiant.routes');
const filiereRoutes = require('./routes/filiere.routes');
const justificationRoutes = require('./routes/justification.routes');
const statistiqueRoutes = require('./routes/statistique.routes');
const vigileRoutes = require('./routes/vigile.routes');
const authRoutes = require('./routes/auth.routes');

// Utilisation des routes
app.use('/api/auth', authRoutes);
app.use('/api/admins', adminRoutes);

app.use('/api/absences', absenceRoutes);
app.use('/api/cours', coursRoutes);
app.use('/api/etudiants', etudiantRoutes);
app.use('/api/filieres', filiereRoutes);
app.use('/api/justifications', justificationRoutes);
app.use('/api/statistiques', statistiqueRoutes);
app.use('/api/vigiles', vigileRoutes);

// Gestion des erreurs 404
app.use((req, res, next) => {
  res.status(404).json({ message: 'Route non trouvée' });
});

// Gestion des erreurs globales
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Erreur serveur', error: err.message });
});

// Démarrage du serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, async () => {
  try {
    // Test de la connexion à la base de données
    const connection = await pool.getConnection();
    console.log('Connecté à la base de données MySQL');
    connection.release();

    // Démarrage des services CRON
    CronService.startAbsenceCheck();
    CronService.startDailyStats();
    console.log(
      'Services CRON démarrés pour la vérification automatique des absences'
    );

    console.log(`Serveur démarré sur le port ${PORT}`);
  } catch (err) {
    console.error('Erreur de connexion à la base de données :', err);
    process.exit(1);
  }
});

module.exports = app;
