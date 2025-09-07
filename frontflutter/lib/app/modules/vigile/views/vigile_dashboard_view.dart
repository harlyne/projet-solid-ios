import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../controllers/vigile_dashboard_controller.dart';

class VigileDashboardView extends StatelessWidget {
  final VigileDashboardController controller = Get.put(VigileDashboardController());

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Dashboard Vigile'),
        actions: [
          IconButton(
            icon: const Icon(Icons.logout),
            onPressed: () => Get.offAllNamed('/login'),
            tooltip: 'Déconnexion',
          ),
        ],
      ),
      floatingActionButton: FloatingActionButton.extended(
        onPressed: () {
          Get.toNamed('/vigile/pointer');
        },
        icon: const Icon(Icons.qr_code_scanner),
        label: const Text('Pointer un étudiant'),
      ),
      body: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Filtres et recherche
            Row(
              children: [
                Expanded(
                  child: TextField(
                    decoration: const InputDecoration(
                      hintText: 'Rechercher étudiant...',
                      prefixIcon: Icon(Icons.search),
                      border: OutlineInputBorder(),
                      isDense: true,
                    ),
                    onChanged: controller.setSearchQuery,
                  ),
                ),
                const SizedBox(width: 8),
                Obx(() => DropdownButton<String>(
                      value: controller.coursFilter.value.isEmpty ? null : controller.coursFilter.value,
                      hint: const Text('Cours'),
                      items: [
                        const DropdownMenuItem<String>(
                          value: '',
                          child: Text('Tous les cours'),
                        ),
                        ...controller.cours
                            .map((c) => DropdownMenuItem<String>(
                                  value: c['nom'],
                                  child: Text(c['nom']),
                                ))
                            .toList(),
                      ],
                      onChanged: (val) => controller.setCoursFilter(val ?? ''),
                      isExpanded: false,
                    )),
              ],
            ),
            const SizedBox(height: 16),
            // Liste des pointages
            Expanded(
              child: Obx(() {
                if (controller.isLoading.value) {
                  return const Center(child: CircularProgressIndicator());
                }
                if (controller.error.value.isNotEmpty) {
                  return Center(child: Text(controller.error.value));
                }
                if (controller.pointages.isEmpty) {
                  return const Center(child: Text('Aucun pointage trouvé.'));
                }
                return ListView.separated(
                  itemCount: controller.pointages.length,
                  separatorBuilder: (_, __) => const Divider(),
                  itemBuilder: (context, index) {
                    final p = controller.pointages[index];
                    return ListTile(
                      leading: const Icon(Icons.person),
                      title: Text('${p.etudiantNom} ${p.etudiantPrenom}'),
                      subtitle: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text('Matricule : ${p.matricule}'),
                          Text('Filière : ${p.filiere}'),
                          Text('Cours : ${p.coursNom}'),
                          Text('Début : ${p.heureDebut}  Fin : ${p.heureFin}'),
                          Text('Date : ${p.dateCours}  Pointage : ${p.heurePointage}'),
                          Text('Statut : ${p.statut}'),
                        ],
                      ),
                      isThreeLine: true,
                    );
                  },
                );
              }),
            ),
          ],
        ),
      ),
    );
  }
}
