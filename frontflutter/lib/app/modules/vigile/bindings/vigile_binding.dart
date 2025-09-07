import 'package:get/get.dart';
import '../controllers/vigile_dashboard_controller.dart';
import '../services/vigile_service.dart';

class VigileBinding extends Bindings {
  @override
  void dependencies() {
    Get.lazyPut<VigileService>(() => VigileService());
    Get.lazyPut<VigileDashboardController>(() => VigileDashboardController());
  }
}
