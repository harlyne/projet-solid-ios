
import 'package:http/http.dart' as http;
import 'dart:convert';
import 'package:flutter_dotenv/flutter_dotenv.dart';
import '../models/pointage_model.dart';
import 'package:get_storage/get_storage.dart';

class VigileService {
  static String get baseUrl => dotenv.env['API_URL'] ?? '';

  static Future<List<PointageModel>> getPointagesByVigile(int vigileId, {String? search, String? cours}) async {
    final queryParams = <String, String>{'vigile_id': vigileId.toString()};
    if (search != null && search.isNotEmpty) queryParams['nom_etudiant'] = search;
    if (cours != null && cours.isNotEmpty) queryParams['cours_nom'] = cours;
    
    // Utiliser l'endpoint search au lieu de l'endpoint simple
    final uri = Uri.parse('$baseUrl/absences/search').replace(queryParameters: queryParams);
    final box = GetStorage();
    final token = box.read('token');
    
    print('URL: $uri'); // Debug
    print('Token: ${token != null ? "présent" : "absent"}'); // Debug
    
    final response = await http.get(
      uri,
      headers: token != null ? {'Authorization': 'Bearer $token'} : {},
    );
    
    print('Status: ${response.statusCode}'); // Debug
    print('Body: ${response.body}'); // Debug
    
    if (response.statusCode == 200) {
      final List data = jsonDecode(response.body);
      return data.map((e) => PointageModel.fromJson(e)).toList();
    } else {
      throw Exception('Erreur lors du chargement des pointages: ${response.statusCode}');
    }
  }

  static Future<PointageModel> pointerEtudiant({
    required int etudiantId,
    required int coursId,
    required int vigileId,
  }) async {
    final uri = Uri.parse('$baseUrl/absences/pointage');
    final box = GetStorage();
    final token = box.read('token');
    
    final body = {
      'etudiant_id': etudiantId,
      'cours_id': coursId,
      'vigile_id': vigileId,
    };
    
    print('Envoi pointage à: $uri');
    print('Body: $body');
    print('Token: ${token != null ? "présent" : "absent"}');
    
    final response = await http.post(
      uri,
      headers: {
        'Content-Type': 'application/json',
        if (token != null) 'Authorization': 'Bearer $token',
      },
      body: jsonEncode(body),
    );
    
    print('Response status: ${response.statusCode}');
    print('Response body: ${response.body}');
    
    if (response.statusCode == 201) {
      return PointageModel.fromJson(jsonDecode(response.body));
    } else {
      throw Exception('Erreur lors du pointage: ${response.statusCode} - ${response.body}');
    }
  }
}
