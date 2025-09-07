const QRCode = require('qrcode');

class QRCodeService {
  // Génère un QR Code pour un étudiant
  static async generateStudentQRCode(etudiant) {
    const qrData = {
      matricule: etudiant.matricule,
      id: etudiant.id,
      type: 'student',
      timestamp: Date.now()
    };

    try {
      const qrCodeDataURL = await QRCode.toDataURL(JSON.stringify(qrData));
      return qrCodeDataURL;
    } catch (error) {
      throw new Error('Erreur lors de la génération du QR Code');
    }
  }

  // Vérifie et décode un QR Code scanné
  static verifyQRCode(qrCodeData) {
    try {
      const data = JSON.parse(qrCodeData);
      
      // Vérifier la structure des données
      if (!data.matricule || !data.id || data.type !== 'student') {
        throw new Error('QR Code invalide');
      }

      // Vérifier que le QR Code n'est pas trop ancien (ex: 24h)
      const maxAge = 24 * 60 * 60 * 1000; // 24 heures
      if (Date.now() - data.timestamp > maxAge) {
        throw new Error('QR Code expiré');
      }

      return {
        matricule: data.matricule,
        etudiant_id: data.id,
        isValid: true
      };
    } catch (error) {
      return {
        isValid: false,
        error: error.message
      };
    }
  }
}

module.exports = QRCodeService;
