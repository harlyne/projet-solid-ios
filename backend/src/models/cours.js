class Cours {
  constructor(id, nom, date, heure_debut, heure_fin, filiere_id) {
    this.id = id;
    this.nom = nom;
    this.date = date;
    this.heure_debut = heure_debut;
    this.heure_fin = heure_fin;
    this.filiere_id = filiere_id;
  }
}

module.exports = Cours;