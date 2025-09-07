class EtudiantModel {
  final int id;
  final String nom;
  final String prenom;
  final String matricule;
  final String email;
  final int filiereId;
  final String? filiereName;

  EtudiantModel({
    required this.id,
    required this.nom,
    required this.prenom,
    required this.matricule,
    required this.email,
    required this.filiereId,
    this.filiereName,
  });

  factory EtudiantModel.fromJson(Map<String, dynamic> json) {
    return EtudiantModel(
      id: json['id'] ?? 0,
      nom: json['nom'] ?? '',
      prenom: json['prenom'] ?? '',
      matricule: json['matricule'] ?? '',
      email: json['email'] ?? '',
      filiereId: json['filiere_id'] ?? 0,
      filiereName: json['filiere_nom'],
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'nom': nom,
      'prenom': prenom,
      'matricule': matricule,
      'email': email,
      'filiere_id': filiereId,
      'filiere_nom': filiereName,
    };
  }

  String get nomComplet => '$prenom $nom';
}
