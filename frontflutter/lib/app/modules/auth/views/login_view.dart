
import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../controllers/auth_controller.dart';


class LoginView extends StatelessWidget {
  final AuthController controller = Get.put(AuthController());
  final TextEditingController emailController = TextEditingController();
  final TextEditingController passwordController = TextEditingController();

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFFC9700),
      body: Center(
        child: SingleChildScrollView(
          child: Container(
            width: 350,
            padding: const EdgeInsets.symmetric(vertical: 32),
            decoration: BoxDecoration(
              color: const Color(0xFFFC9700),
            ),
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                // Titre
                const Align(
                  alignment: Alignment.centerLeft,
                  child: Padding(
                    padding: EdgeInsets.only(left: 12, bottom: 8),
                    child: Text('login', style: TextStyle(color: Colors.white70, fontSize: 16)),
                  ),
                ),
                // Carte blanche
                Container(
                  width: 320,
                  padding: const EdgeInsets.symmetric(vertical: 32, horizontal: 24),
                  decoration: BoxDecoration(
                    color: Colors.white,
                    borderRadius: BorderRadius.circular(4),
                  ),
                  child: Column(
                    children: [
                      // Logo ISM
                      Container(
                        margin: const EdgeInsets.only(bottom: 24),
                        child: Image.asset(
                          'assets/ism-logo.jpg',
                          width: 140,
                          height: 140,
                          fit: BoxFit.contain,
                        ),
                      ),
                      // Email
                      TextField(
                        controller: emailController,
                        decoration: InputDecoration(
                          hintText: 'Votre email.',
                          filled: true,
                          fillColor: const Color(0xFFF3F3F3),
                          contentPadding: const EdgeInsets.symmetric(vertical: 14, horizontal: 16),
                          border: OutlineInputBorder(
                            borderRadius: BorderRadius.circular(8),
                            borderSide: BorderSide.none,
                          ),
                        ),
                        style: const TextStyle(fontSize: 15),
                      ),
                      const SizedBox(height: 16),
                      // Mot de passe
                      TextField(
                        controller: passwordController,
                        obscureText: true,
                        decoration: InputDecoration(
                          hintText: 'Votre mot de passe',
                          filled: true,
                          fillColor: const Color(0xFFF3F3F3),
                          contentPadding: const EdgeInsets.symmetric(vertical: 14, horizontal: 16),
                          border: OutlineInputBorder(
                            borderRadius: BorderRadius.circular(8),
                            borderSide: BorderSide.none,
                          ),
                        ),
                        style: const TextStyle(fontSize: 15),
                      ),
                      const SizedBox(height: 18),
                      // Bouton connexion
                      Obx(() => controller.isLoading.value
                          ? const CircularProgressIndicator()
                          : SizedBox(
                              width: double.infinity,
                              child: ElevatedButton(
                                style: ElevatedButton.styleFrom(
                                  backgroundColor: const Color(0xFF442A1B),
                                  padding: const EdgeInsets.symmetric(vertical: 12),
                                  shape: RoundedRectangleBorder(
                                    borderRadius: BorderRadius.circular(8),
                                  ),
                                  textStyle: const TextStyle(
                                    fontWeight: FontWeight.w600,
                                    fontSize: 15,
                                  ),
                                ),
                                onPressed: () async {
                                  final success = await controller.login(
                                    emailController.text,
                                    passwordController.text,
                                  );
                                  if (success) {
                                    Get.snackbar('Succès', 'Connexion réussie');
                                  } else {
                                    Get.snackbar('Erreur', controller.error.value,
                                        backgroundColor: Colors.red, colorText: Colors.white);
                                  }
                                },
                                child: const Text('connexion'),
                              ),
                            )),
                      const SizedBox(height: 10),
                      // Lien mot de passe oublié
                      Center(
                        child: GestureDetector(
                          onTap: () {
                            Get.snackbar('Info', 'Fonctionnalité mot de passe oublié à implémenter');
                          },
                          child: const Text(
                            'Mot de passe oublié ? Cliquez ici !',
                            style: TextStyle(
                              color: Color(0xFFFC9700),
                              fontSize: 13.5,
                              fontWeight: FontWeight.w700,
                            ),
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
