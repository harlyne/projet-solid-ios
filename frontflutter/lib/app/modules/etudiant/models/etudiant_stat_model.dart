class EtudiantStatModel {
  final int totalPresences;
  final int totalRetards;
  final int totalAbsences;
  final int totalJustifications;
  final double tauxPresence;

  EtudiantStatModel({
    required this.totalPresences,
    required this.totalRetards,
    required this.totalAbsences,
    required this.totalJustifications,
    required this.tauxPresence,
  });

  factory EtudiantStatModel.fromJson(Map<String, dynamic> json) {
    return EtudiantStatModel(
      totalPresences: json['totalPresences'] ?? 0,
      totalRetards: json['totalRetards'] ?? 0,
      totalAbsences: json['totalAbsences'] ?? 0,
      totalJustifications: json['totalJustifications'] ?? 0,
      tauxPresence: (json['tauxPresence'] ?? 0.0).toDouble(),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'totalPresences': totalPresences,
      'totalRetards': totalRetards,
      'totalAbsences': totalAbsences,
      'totalJustifications': totalJustifications,
      'tauxPresence': tauxPresence,
    };
  }

  EtudiantStatModel copyWith({
    int? totalPresences,
    int? totalRetards,
    int? totalAbsences,
    int? totalJustifications,
    double? tauxPresence,
  }) {
    return EtudiantStatModel(
      totalPresences: totalPresences ?? this.totalPresences,
      totalRetards: totalRetards ?? this.totalRetards,
      totalAbsences: totalAbsences ?? this.totalAbsences,
      totalJustifications: totalJustifications ?? this.totalJustifications,
      tauxPresence: tauxPresence ?? this.tauxPresence,
    );
  }

  @override
  String toString() {
    return 'EtudiantStatModel(totalPresences: $totalPresences, totalRetards: $totalRetards, totalAbsences: $totalAbsences, totalJustifications: $totalJustifications, tauxPresence: $tauxPresence)';
  }
}
