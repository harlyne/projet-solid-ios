class PointageModel {
  final int id;
  final String etudiantNom;
  final String etudiantPrenom;
  final String matricule;
  final String filiere;
  final String coursNom;
  final String heureDebut;
  final String heureFin;
  final String dateCours;
  final String heurePointage;
  final String statut;

  PointageModel({
    required this.id,
    required this.etudiantNom,
    required this.etudiantPrenom,
    required this.matricule,
    required this.filiere,
    required this.coursNom,
    required this.heureDebut,
    required this.heureFin,
    required this.dateCours,
    required this.heurePointage,
    required this.statut,
  });

  factory PointageModel.fromJson(Map<String, dynamic> json) {
    return PointageModel(
      id: json['id'] ?? 0,
      etudiantNom: json['etudiant_nom'] ?? '',
      etudiantPrenom: json['etudiant_prenom'] ?? '',
      matricule: json['matricule'] ?? '',
      filiere: json['filiere_nom'] ?? '',
      coursNom: json['cours_nom'] ?? '',
      heureDebut: json['heure_debut'] ?? '',
      heureFin: json['heure_fin'] ?? '',
      dateCours: json['date_cours'] ?? json['date'] ?? '',
      heurePointage: json['pointage_heure'] ?? json['created_at'] ?? '',
      statut: json['statut'] ?? '',
    );
  }
}
