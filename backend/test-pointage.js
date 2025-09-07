// Test de la logique de pointage
// Simulons différents scénarios pour vérifier que la logique fonctionne correctement

function testLogicPointage() {
  console.log('=== TEST DE LA LOGIQUE DE POINTAGE ===\n');

  // Scénario de test : Cours de 08h00 à 12h00
  const cours = {
    heure_debut: '08:00:00',
    heure_fin: '12:00:00',
    date: '2025-07-15'
  };

  const tests = [
    { 
      heure_pointage: '07:45:00', 
      description: 'Pointage avant le début du cours (7h45)',
      statut_attendu: 'present'
    },
    { 
      heure_pointage: '08:00:00', 
      description: 'Pointage à l\'heure exacte (8h00)',
      statut_attendu: 'present'
    },
    { 
      heure_pointage: '08:10:00', 
      description: 'Pointage 10 minutes après le début (8h10)',
      statut_attendu: 'present'
    },
    { 
      heure_pointage: '08:29:00', 
      description: 'Pointage 29 minutes après le début (8h29)',
      statut_attendu: 'present'
    },
    { 
      heure_pointage: '08:30:00', 
      description: 'Pointage exactement 30 minutes après (8h30)',
      statut_attendu: 'present'
    },
    { 
      heure_pointage: '08:31:00', 
      description: 'Pointage 31 minutes après le début (8h31)',
      statut_attendu: 'retard'
    },
    { 
      heure_pointage: '10:00:00', 
      description: 'Pointage en milieu de cours (10h00)',
      statut_attendu: 'retard'
    },
    { 
      heure_pointage: '11:59:00', 
      description: 'Pointage juste avant la fin (11h59)',
      statut_attendu: 'retard'
    },
    { 
      heure_pointage: '12:01:00', 
      description: 'Pointage après la fin du cours (12h01)',
      statut_attendu: 'impossible'
    }
  ];

  // Fonction pour simuler la logique de pointage
  function simulerPointage(heurePointage) {
    const aujourdhui = cours.date;
    const heureDebut = new Date(`${aujourdhui}T${cours.heure_debut}`);
    const heureFin = new Date(`${aujourdhui}T${cours.heure_fin}`);
    const heureRetardLimit = new Date(heureDebut.getTime() + 30 * 60 * 1000); // +30 minutes
    const maintenant = new Date(`${aujourdhui}T${heurePointage}`);

    console.log(`Debug pour ${heurePointage}:`);
    console.log(`  - Heure pointage: ${maintenant.toLocaleTimeString()}`);
    console.log(`  - Heure début: ${heureDebut.toLocaleTimeString()}`);
    console.log(`  - Limite retard: ${heureRetardLimit.toLocaleTimeString()}`);
    console.log(`  - Heure fin: ${heureFin.toLocaleTimeString()}`);

    let statut;
    
    // 1. Vérifier si le cours est terminé
    if (maintenant > heureFin) {
      statut = 'impossible';
    }
    // 2. Vérifier si l'étudiant arrive en retard (après heure_debut + 30min)
    else if (maintenant > heureRetardLimit) {
      statut = 'retard';
    }
    // 3. Sinon, l'étudiant est présent
    else {
      statut = 'present';
    }

    return statut;
  }

  // Exécuter les tests
  let testsReussis = 0;
  let testsTotal = tests.length;

  tests.forEach((test, index) => {
    console.log(`\n--- Test ${index + 1}: ${test.description} ---`);
    const statutObtenu = simulerPointage(test.heure_pointage);
    const reussi = statutObtenu === test.statut_attendu;
    
    console.log(`Statut attendu: ${test.statut_attendu}`);
    console.log(`Statut obtenu: ${statutObtenu}`);
    console.log(`Résultat: ${reussi ? '✅ RÉUSSI' : '❌ ÉCHEC'}`);
    
    if (reussi) testsReussis++;
  });

  console.log(`\n=== RÉSUMÉ DES TESTS ===`);
  console.log(`Tests réussis: ${testsReussis}/${testsTotal}`);
  console.log(`Pourcentage de réussite: ${(testsReussis/testsTotal*100).toFixed(1)}%`);
}

// Exécuter les tests
testLogicPointage();
