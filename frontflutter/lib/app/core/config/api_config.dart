class ApiConfig {
  static const String baseUrl = 'http://localhost:5000/api';
  
  // Auth endpoints
  static const String loginEndpoint = '$baseUrl/auth/login';
  static const String registerEndpoint = '$baseUrl/auth/register';
  
  // Etudiant endpoints
  static const String etudiantProfileEndpoint = '$baseUrl/etudiants/profile';
  static const String etudiantAbsencesEndpoint = '$baseUrl/etudiants/absences';
  static const String etudiantStatsEndpoint = '$baseUrl/etudiants/stats';
  static const String justifierAbsenceEndpoint = '$baseUrl/etudiants/justifier';
  
  // Vigile endpoints
  static const String vigilePointagesEndpoint = '$baseUrl/vigile/pointages';
  static const String createPointageEndpoint = '$baseUrl/absences/pointage';
  static const String searchAbsencesEndpoint = '$baseUrl/absences/search';
  
  // Common headers
  static Map<String, String> get headers => {
    'Content-Type': 'application/json',
  };
  
  static Map<String, String> getAuthHeaders(String token) => {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer $token',
  };
}
