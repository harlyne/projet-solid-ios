class Vigile {
  constructor(id, nom, prenom, email, password, matricule, created_at) {
    this.id = id;
    this.nom = nom;
    this.prenom = prenom;
    this.email = email;
    this.password = password;
    this.matricule = matricule;
    this.created_at = created_at;
  }
}

module.exports = Vigile;