import 'package:get/get.dart';
import '../modules/auth/views/login_view.dart';
import '../modules/etudiant/views/etudiant_dashboard_view.dart';
import '../modules/etudiant/bindings/etudiant_binding.dart';
import '../modules/vigile/views/vigile_dashboard_view.dart';
import '../modules/vigile/views/pointer_etudiant_view.dart';
import '../modules/vigile/bindings/vigile_binding.dart';

class AppPages {
  static final routes = [
    GetPage(
      name: '/login', 
      page: () => LoginView(),
    ),
    GetPage(
      name: '/etudiant-dashboard', 
      page: () => const EtudiantDashboardView(),
      binding: EtudiantBinding(),
    ),
    GetPage(
      name: '/etudiant', 
      page: () => const EtudiantDashboardView(),
      binding: EtudiantBinding(),
    ),
    GetPage(
      name: '/vigile-dashboard', 
      page: () => VigileDashboardView(),
      binding: VigileBinding(),
    ),
    GetPage(
      name: '/vigile', 
      page: () => VigileDashboardView(),
      binding: VigileBinding(),
    ),
    GetPage(
      name: '/pointer-etudiant', 
      page: () => PointerEtudiantView(),
    ),
    GetPage(
      name: '/vigile/pointer', 
      page: () => PointerEtudiantView(),
    ),
  ];
}
