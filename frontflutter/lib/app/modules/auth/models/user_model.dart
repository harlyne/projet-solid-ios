class UserModel {
  final int id;
  final String nom;
  final String prenom;
  final String role;

  UserModel({
    required this.id,
    required this.nom,
    required this.prenom,
    required this.role,
  });

  factory UserModel.fromJson(Map<String, dynamic> json) {
    return UserModel(
      id: json['id'],
      nom: json['nom'],
      prenom: json['prenom'],
      role: json['role'],
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'nom': nom,
      'prenom': prenom,
      'role': role,
    };
  }
}
