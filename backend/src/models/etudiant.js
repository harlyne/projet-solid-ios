class Etudiant {
  constructor(id, nom, prenom, email, password, matricule, filiere_id, created_at) {
    this.id = id;
    this.nom = nom;
    this.prenom = prenom;
    this.email = email;
    this.password = password;
    this.matricule = matricule;
    this.filiere_id = filiere_id;
    this.created_at = created_at;
  }
}

module.exports = Etudiant;