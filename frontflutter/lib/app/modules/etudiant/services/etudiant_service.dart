import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:get_storage/get_storage.dart';
import '../models/etudiant_model.dart';
import '../models/etudiant_stat_model.dart';
import '../../../core/models/absence_model.dart';

class EtudiantService {
  static const String baseUrl = 'http://localhost:5000/api';
  final GetStorage storage = GetStorage();

  String? get _token => storage.read('token');

  Map<String, String> get _headers => {
        'Content-Type': 'application/json',
        if (_token != null) 'Authorization': 'Bearer $_token',
      };

  // Récupérer les informations de l'étudiant connecté
  Future<EtudiantModel?> getEtudiantProfile() async {
    try {
      print('🔍 Récupération du profil étudiant...');
      
      final response = await http.get(
        Uri.parse('$baseUrl/etudiants/profile'),
        headers: _headers,
      );

      print('📊 Status: ${response.statusCode}');
      print('📋 Body: ${response.body}');

      if (response.statusCode == 200) {
        final data = json.decode(response.body);
        return EtudiantModel.fromJson(data);
      } else {
        print('❌ Erreur récupération profil: ${response.statusCode}');
        return null;
      }
    } catch (e) {
      print('❌ Exception récupération profil: $e');
      return null;
    }
  }

  // Récupérer les absences/pointages de l'étudiant
  Future<List<AbsenceModel>> getEtudiantAbsences({
    String? statut,
    String? dateDebut,
    String? dateFin,
  }) async {
    try {
      print('🔍 Récupération absences étudiant...');
      
      String url = '$baseUrl/absences/etudiant';
      Map<String, String> queryParams = {};
      
      if (statut != null) queryParams['statut'] = statut;
      if (dateDebut != null) queryParams['date_debut'] = dateDebut;
      if (dateFin != null) queryParams['date_fin'] = dateFin;
      
      if (queryParams.isNotEmpty) {
        url += '?' + queryParams.entries
            .map((e) => '${e.key}=${Uri.encodeComponent(e.value)}')
            .join('&');
      }

      final response = await http.get(
        Uri.parse(url),
        headers: _headers,
      );

      print('📊 Status: ${response.statusCode}');
      print('📋 Body: ${response.body}');

      if (response.statusCode == 200) {
        final List<dynamic> data = json.decode(response.body);
        return data.map((json) => AbsenceModel.fromJson(json)).toList();
      } else {
        print('❌ Erreur récupération absences: ${response.statusCode}');
        return [];
      }
    } catch (e) {
      print('❌ Exception récupération absences: $e');
      return [];
    }
  }

  // Récupérer les statistiques de l'étudiant
  Future<EtudiantStatModel?> getEtudiantStats() async {
    try {
      print('🔍 Récupération statistiques étudiant...');
      
      final response = await http.get(
        Uri.parse('$baseUrl/statistiques/etudiant'),
        headers: _headers,
      );

      print('📊 Status: ${response.statusCode}');
      print('📋 Body: ${response.body}');

      if (response.statusCode == 200) {
        final data = json.decode(response.body);
        return EtudiantStatModel.fromJson(data);
      } else {
        print('❌ Erreur récupération stats: ${response.statusCode}');
        return null;
      }
    } catch (e) {
      print('❌ Exception récupération stats: $e');
      return null;
    }
  }

  // Justifier une absence
  Future<bool> justifierAbsence(int absenceId, String motif, String? pieceJointe) async {
    try {
      print('📝 Justification absence ID: $absenceId');
      print('🔍 Motif: $motif');
      
      final body = {
        'motif': motif,
        if (pieceJointe != null) 'piece_jointe': pieceJointe,
      };

      final response = await http.post(
        Uri.parse('$baseUrl/justifications'),
        headers: _headers,
        body: json.encode({
          'absence_id': absenceId,
          ...body,
        }),
      );

      print('📊 Status: ${response.statusCode}');
      print('📋 Body: ${response.body}');

      if (response.statusCode == 201) {
        print('✅ Justification créée avec succès');
        return true;
      } else {
        print('❌ Erreur création justification: ${response.statusCode}');
        return false;
      }
    } catch (e) {
      print('❌ Exception justification: $e');
      return false;
    }
  }

  // Récupérer les justifications de l'étudiant
  Future<List<dynamic>> getEtudiantJustifications() async {
    try {
      print('🔍 Récupération justifications étudiant...');
      
      final response = await http.get(
        Uri.parse('$baseUrl/justifications/etudiant'),
        headers: _headers,
      );

      print('📊 Status: ${response.statusCode}');
      print('📋 Body: ${response.body}');

      if (response.statusCode == 200) {
        final List<dynamic> data = json.decode(response.body);
        return data;
      } else {
        print('❌ Erreur récupération justifications: ${response.statusCode}');
        return [];
      }
    } catch (e) {
      print('❌ Exception récupération justifications: $e');
      return [];
    }
  }
}
