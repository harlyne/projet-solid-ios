import 'package:get/get.dart';
import '../controllers/etudiant_dashboard_controller.dart';
import '../services/etudiant_service.dart';

class EtudiantBinding extends Bindings {
  @override
  void dependencies() {
    Get.lazyPut<EtudiantService>(() => EtudiantService());
    Get.lazyPut<EtudiantDashboardController>(() => EtudiantDashboardController());
  }
}
