import 'package:get/get.dart';
import '../models/etudiant_model.dart';
import '../models/etudiant_stat_model.dart';
import '../../../core/models/absence_model.dart';
import '../services/etudiant_service.dart';

class EtudiantDashboardController extends GetxController {
  final EtudiantService _etudiantService = EtudiantService();

  // État de chargement
  final RxBool isLoading = false.obs;
  final RxBool isLoadingStats = false.obs;
  final RxBool isLoadingAbsences = false.obs;

  // Données de l'étudiant
  final Rx<EtudiantModel?> etudiant = Rx<EtudiantModel?>(null);
  final Rx<EtudiantStatModel?> stats = Rx<EtudiantStatModel?>(null);
  final RxList<AbsenceModel> absences = <AbsenceModel>[].obs;
  final RxList<dynamic> justifications = <dynamic>[].obs;

  // Filtres
  final RxString selectedStatut = 'tous'.obs;
  final RxString searchQuery = ''.obs;

  // Options de statut
  final List<Map<String, String>> statutOptions = [
    {'value': 'tous', 'label': 'Tous les statuts'},
    {'value': 'absent', 'label': 'Absent'},
    {'value': 'present', 'label': 'Présent'},
    {'value': 'retard', 'label': 'Retard'},
  ];

  @override
  void onInit() {
    super.onInit();
    loadEtudiantData();
  }

  // Charger toutes les données de l'étudiant
  Future<void> loadEtudiantData() async {
    await Future.wait([
      loadEtudiantProfile(),
      loadEtudiantStats(),
      loadEtudiantAbsences(),
      loadEtudiantJustifications(),
    ]);
  }

  // Charger le profil de l'étudiant
  Future<void> loadEtudiantProfile() async {
    try {
      isLoading.value = true;
      final profile = await _etudiantService.getEtudiantProfile();
      if (profile != null) {
        etudiant.value = profile;
      }
    } catch (e) {
      Get.snackbar('Erreur', 'Impossible de charger le profil');
    } finally {
      isLoading.value = false;
    }
  }

  // Charger les statistiques
  Future<void> loadEtudiantStats() async {
    try {
      isLoadingStats.value = true;
      final etudiantStats = await _etudiantService.getEtudiantStats();
      if (etudiantStats != null) {
        stats.value = etudiantStats;
      }
    } catch (e) {
      Get.snackbar('Erreur', 'Impossible de charger les statistiques');
    } finally {
      isLoadingStats.value = false;
    }
  }

  // Charger les absences/pointages
  Future<void> loadEtudiantAbsences() async {
    try {
      isLoadingAbsences.value = true;
      final etudiantAbsences = await _etudiantService.getEtudiantAbsences(
        statut: selectedStatut.value == 'tous' ? null : selectedStatut.value,
      );
      absences.value = etudiantAbsences;
    } catch (e) {
      Get.snackbar('Erreur', 'Impossible de charger les absences');
    } finally {
      isLoadingAbsences.value = false;
    }
  }

  // Charger les justifications
  Future<void> loadEtudiantJustifications() async {
    try {
      final etudiantJustifications = await _etudiantService.getEtudiantJustifications();
      justifications.value = etudiantJustifications;
    } catch (e) {
      Get.snackbar('Erreur', 'Impossible de charger les justifications');
    }
  }

  // Filtrer par statut
  void onStatutChanged(String statut) {
    selectedStatut.value = statut;
    loadEtudiantAbsences();
  }

  // Recherche
  void onSearchChanged(String query) {
    searchQuery.value = query;
  }

  // Justifier une absence
  Future<void> justifierAbsence(int absenceId, String motif) async {
    try {
      final success = await _etudiantService.justifierAbsence(absenceId, motif, null);
      if (success) {
        Get.snackbar('Succès', 'Justification envoyée avec succès');
        await loadEtudiantJustifications();
        await loadEtudiantAbsences(); // Recharger pour voir le changement
      } else {
        Get.snackbar('Erreur', 'Impossible d\'envoyer la justification');
      }
    } catch (e) {
      Get.snackbar('Erreur', 'Erreur lors de l\'envoi de la justification');
    }
  }

  // Obtenir les absences filtrées
  List<AbsenceModel> get filteredAbsences {
    var filtered = absences.where((absence) {
      // Filtre par recherche
      if (searchQuery.value.isNotEmpty) {
        return absence.coursNom.toLowerCase().contains(searchQuery.value.toLowerCase()) ||
               absence.statut.toLowerCase().contains(searchQuery.value.toLowerCase());
      }
      return true;
    }).toList();

    // Trier par date décroissante
    filtered.sort((a, b) => b.date.compareTo(a.date));
    return filtered;
  }

  // Rafraîchir toutes les données
  Future<void> refreshData() async {
    await loadEtudiantData();
  }

  // Générer QR Code pour l'étudiant
  String get qrCodeData {
    if (etudiant.value != null) {
      return 'STUDENT:${etudiant.value!.matricule}:${etudiant.value!.id}';
    }
    return '';
  }
}
