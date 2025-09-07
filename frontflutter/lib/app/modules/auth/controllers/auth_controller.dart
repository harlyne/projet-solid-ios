import 'package:get/get.dart';
import 'package:get_storage/get_storage.dart';
import '../services/auth_service.dart';
import '../models/user_model.dart';

class AuthController extends GetxController {
  var isLoading = false.obs;
  var error = ''.obs;
  Rx<UserModel?> user = Rx<UserModel?>(null);
  String? token;
  final box = GetStorage();

  @override
  void onInit() {
    super.onInit();
    token = box.read('token');
    // Charger l'utilisateur si besoin
  }

  Future<bool> login(String email, String password) async {
    isLoading.value = true;
    error.value = '';
    try {
      final result = await AuthService.login(email, password);
      if (result != null) {
        token = result['token'];
        user.value = result['user'];
        box.write('token', token);
        box.write('user', user.value!.toJson());
        // Redirection selon le rôle
        if (user.value!.role == 'etudiant') {
          Get.offAllNamed('/etudiant');
        } else if (user.value!.role == 'vigile') {
          Get.offAllNamed('/vigile');
        } else {
          error.value = 'Rôle inconnu';
          return false;
        }
        return true;
      } else {
        error.value = 'Identifiants invalides';
        return false;
      }
    } catch (e) {
      error.value = 'Erreur de connexion';
      return false;
    } finally {
      isLoading.value = false;
    }
  }

  void logout() {
    token = null;
    user.value = null;
    box.remove('token');
    box.remove('user');
    Get.offAllNamed('/login');
  }
}
