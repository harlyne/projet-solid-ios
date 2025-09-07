
import 'package:get/get.dart';
import '../models/pointage_model.dart';
import '../services/vigile_service.dart';
import 'package:get_storage/get_storage.dart';
import 'package:http/http.dart' as http;
import 'dart:convert';

class VigileDashboardController extends GetxController {
  var pointages = <PointageModel>[].obs;
  var isLoading = false.obs;
  var error = ''.obs;
  var searchQuery = ''.obs;
  var coursFilter = ''.obs;

  var cours = <Map<String, dynamic>>[].obs;

  int? vigileId;

  @override
  void onInit() {
    super.onInit();
    final box = GetStorage();
    final user = box.read('user');
    if (user != null && user['role'] == 'vigile') {
      vigileId = user['id'];
      fetchCours();
      fetchPointages();
    }
  }

  void fetchCours() async {
    try {
      final box = GetStorage();
      final token = box.read('token');
      final response = await http.get(
        Uri.parse('${VigileService.baseUrl}/cours'),
        headers: token != null ? {'Authorization': 'Bearer $token'} : {},
      );
      if (response.statusCode == 200) {
        cours.value = List<Map<String, dynamic>>.from(jsonDecode(response.body));
      }
    } catch (_) {}
  }

  void fetchPointages() async {
    if (vigileId == null) return;
    isLoading.value = true;
    try {
      pointages.value = await VigileService.getPointagesByVigile(
        vigileId!,
        search: searchQuery.value,
        cours: coursFilter.value,
      );
      error.value = '';
    } catch (e) {
      error.value = e.toString();
      print('Erreur fetchPointages: $e'); // Debug
    } finally {
      isLoading.value = false;
    }
  }

  void setSearchQuery(String query) {
    searchQuery.value = query;
    fetchPointages();
  }

  void setCoursFilter(String cours) {
    coursFilter.value = cours;
    fetchPointages();
  }
}
