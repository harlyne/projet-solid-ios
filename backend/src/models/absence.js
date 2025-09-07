class Absence {
  constructor(id, etudiant_id, cours_id, date, statut, vigile_id) {
    this.id = id;
    this.etudiant_id = etudiant_id;
    this.cours_id = cours_id;
    this.date = date;
    this.statut = statut; // 'absent', 'retard', 'present'
    this.vigile_id = vigile_id; // référence à la table vigiles
  }
}

module.exports = Absence;