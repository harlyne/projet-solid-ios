class Justification {
  constructor(id, absence_id, etudiant_id, motif, statut, admin_id, created_at) {
    this.id = id;
    this.absence_id = absence_id;
    this.etudiant_id = etudiant_id; // ID de l'étudiant qui justifie
    this.motif = motif;
    this.statut = statut; // 'en_attente', 'valide', 'refuse'
    this.admin_id = admin_id; // ID de l'admin qui valide/refuse
    this.created_at = created_at;
  }
}

module.exports = Justification;