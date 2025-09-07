import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:get_storage/get_storage.dart';
import 'package:http/http.dart' as http;
import 'dart:convert';
import '../controllers/vigile_dashboard_controller.dart';
import '../services/vigile_service.dart';

class PointerEtudiantView extends StatelessWidget {
  final VigileDashboardController controller = Get.find<VigileDashboardController>();
  final TextEditingController matriculeController = TextEditingController();
  final RxString selectedCours = ''.obs;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Pointer un étudiant')),
      body: Padding(
        padding: const EdgeInsets.all(24.0),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            // QR code image
            Center(
              child: Image.asset(
                'assets/qr-code.jpg',
                width: 180,
                height: 180,
                fit: BoxFit.contain,
              ),
            ),
            const SizedBox(height: 32),
            TextField(
              controller: matriculeController,
              decoration: const InputDecoration(
                labelText: 'Matricule étudiant',
                border: OutlineInputBorder(),
                prefixIcon: Icon(Icons.badge),
              ),
            ),
            const SizedBox(height: 16),
            Obx(() => DropdownButton<String>(
                  value: selectedCours.value.isEmpty ? null : selectedCours.value,
                  hint: const Text('Sélectionner un cours'),
                  items: controller.cours
                      .map((c) => DropdownMenuItem<String>(
                            value: c['id'].toString(),
                            child: Text(c['nom']),
                          ))
                      .toList(),
                  onChanged: (val) => selectedCours.value = val ?? '',
                  isExpanded: true,
                )),
            const SizedBox(height: 24),
            ElevatedButton.icon(
              icon: const Icon(Icons.check),
              label: const Text('Pointer'),
              onPressed: () async {
                final matricule = matriculeController.text.trim();
                final coursIdStr = selectedCours.value;
                if (matricule.isEmpty || coursIdStr.isEmpty) {
                  Get.snackbar('Erreur', 'Veuillez saisir le matricule et choisir un cours');
                  return;
                }
                try {
                  // 1. Chercher l'étudiant par matricule
                  final box = GetStorage();
                  final token = box.read('token');
                  final apiUrl = '${VigileService.baseUrl}/etudiants/search?matricule=$matricule';
                  final response = await http.get(Uri.parse(apiUrl), headers: token != null ? {'Authorization': 'Bearer $token'} : {});
                  if (response.statusCode == 200) {
                    final List etudiants = jsonDecode(response.body);
                    if (etudiants.isEmpty) {
                      Get.snackbar('Erreur', 'Aucun étudiant trouvé pour ce matricule');
                      return;
                    }
                    final etudiantId = etudiants[0]['id'];
                    final coursId = int.parse(coursIdStr);
                    final vigileId = controller.vigileId;
                    
                    print('Données de pointage:');
                    print('etudiantId: $etudiantId');
                    print('coursId: $coursId');
                    print('vigileId: $vigileId');
                    
                    // 2. Pointer l'étudiant
                    try {
                      await VigileService.pointerEtudiant(
                        etudiantId: etudiantId,
                        coursId: coursId,
                        vigileId: vigileId!,
                      );
                      Get.snackbar('Succès', 'Pointage effectué avec succès');
                      matriculeController.clear();
                      selectedCours.value = '';
                    } catch (e) {
                      Get.snackbar('Erreur', 'Erreur lors du pointage: $e');
                      print('Erreur pointage détaillée: $e');
                    }
                  } else {
                    Get.snackbar('Erreur', 'Erreur lors de la recherche étudiant');
                  }
                } catch (e) {
                  Get.snackbar('Erreur', 'Erreur réseau: $e');
                }
              },
              style: ElevatedButton.styleFrom(minimumSize: const Size.fromHeight(48)),
            ),
          ],
        ),
      ),
    );
  }
}
