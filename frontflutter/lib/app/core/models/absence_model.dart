class AbsenceModel {
  final int id;
  final int etudiantId;
  final int coursId;
  final DateTime date;
  final String statut; // 'present', 'retard', 'absent'
  final DateTime? pointageHeure;
  final String? motifJustification;
  final DateTime? justificationDate;
  final String coursNom;
  final String etudiantNom;
  final String etudiantPrenom;
  final String etudiantMatricule;

  AbsenceModel({
    required this.id,
    required this.etudiantId,
    required this.coursId,
    required this.date,
    required this.statut,
    this.pointageHeure,
    this.motifJustification,
    this.justificationDate,
    required this.coursNom,
    required this.etudiantNom,
    required this.etudiantPrenom,
    required this.etudiantMatricule,
  });

  factory AbsenceModel.fromJson(Map<String, dynamic> json) {
    return AbsenceModel(
      id: json['id'] ?? 0,
      etudiantId: json['etudiant_id'] ?? 0,
      coursId: json['cours_id'] ?? 0,
      date: DateTime.parse(json['date'] ?? DateTime.now().toIso8601String()),
      statut: json['statut'] ?? 'absent',
      pointageHeure: json['pointage_heure'] != null 
        ? DateTime.parse(json['pointage_heure'])
        : null,
      motifJustification: json['motif_justification'],
      justificationDate: json['justification_date'] != null
        ? DateTime.parse(json['justification_date'])
        : null,
      coursNom: json['cours_nom'] ?? '',
      etudiantNom: json['etudiant_nom'] ?? '',
      etudiantPrenom: json['etudiant_prenom'] ?? '',
      etudiantMatricule: json['etudiant_matricule'] ?? '',
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'etudiant_id': etudiantId,
      'cours_id': coursId,
      'date': date.toIso8601String(),
      'statut': statut,
      'pointage_heure': pointageHeure?.toIso8601String(),
      'motif_justification': motifJustification,
      'justification_date': justificationDate?.toIso8601String(),
      'cours_nom': coursNom,
      'etudiant_nom': etudiantNom,
      'etudiant_prenom': etudiantPrenom,
      'etudiant_matricule': etudiantMatricule,
    };
  }

  String get nomCompletEtudiant => '$etudiantPrenom $etudiantNom';

  String get formattedDate {
    return '${date.day.toString().padLeft(2, '0')}/${date.month.toString().padLeft(2, '0')}/${date.year}';
  }

  String get formattedPointageHeure {
    if (pointageHeure == null) return 'Non pointé';
    return '${pointageHeure!.hour.toString().padLeft(2, '0')}:${pointageHeure!.minute.toString().padLeft(2, '0')}';
  }

  bool get isJustified => motifJustification != null && motifJustification!.isNotEmpty;

  AbsenceModel copyWith({
    int? id,
    int? etudiantId,
    int? coursId,
    DateTime? date,
    String? statut,
    DateTime? pointageHeure,
    String? motifJustification,
    DateTime? justificationDate,
    String? coursNom,
    String? etudiantNom,
    String? etudiantPrenom,
    String? etudiantMatricule,
  }) {
    return AbsenceModel(
      id: id ?? this.id,
      etudiantId: etudiantId ?? this.etudiantId,
      coursId: coursId ?? this.coursId,
      date: date ?? this.date,
      statut: statut ?? this.statut,
      pointageHeure: pointageHeure ?? this.pointageHeure,
      motifJustification: motifJustification ?? this.motifJustification,
      justificationDate: justificationDate ?? this.justificationDate,
      coursNom: coursNom ?? this.coursNom,
      etudiantNom: etudiantNom ?? this.etudiantNom,
      etudiantPrenom: etudiantPrenom ?? this.etudiantPrenom,
      etudiantMatricule: etudiantMatricule ?? this.etudiantMatricule,
    );
  }
}
