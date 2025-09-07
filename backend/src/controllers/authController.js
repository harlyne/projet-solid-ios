const pool = require('../../config/db');
const { generateToken } = require('../utils/jwt');

// Connexion pour admin, étudiant ou vigile
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const userTypes = [
      { table: 'admins', role: 'admin' },
      { table: 'etudiants', role: 'etudiant' },
      { table: 'vigiles', role: 'vigile' },
    ];

    for (const userType of userTypes) {
      const [rows] = await pool.query(
        `SELECT id, nom, prenom, password FROM ${userType.table} WHERE email = ?`,
        [email]
      );
      if (rows.length > 0) {
        const user = rows[0];
        console.log(`👤 Utilisateur trouvé:`, {
          id: user.id,
          nom: user.nom,
          prenom: user.prenom,
          role: userType.role,
        });

        // Comparaison du mot de passe en clair (comme demandé pour la phase de test)
        if (user.password === password) {
          const token = generateToken({ id: user.id, role: userType.role });
          return res.json({
            token,
            user: {
              id: user.id,
              nom: user.nom,
              prenom: user.prenom,
              role: userType.role,
            },
          });
        } else {
          console.log(' Mot de passe incorrect');
        }
      }
    }

    // Si aucun utilisateur n'a été trouvé dans toutes les tables
    console.log(' Aucun utilisateur trouvé');
    return res.status(401).json({ error: 'Identifiants invalides' });
  } catch (err) {
    console.error(' Erreur:', err);
    return res.status(500).json({ error: 'Erreur serveur' });
  }
};
