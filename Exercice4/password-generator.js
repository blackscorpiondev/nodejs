// 1. Importer le package generate-password
const generator = require("generate-password");

// 2. Créer un mot de passe aléatoire
const password = generator.generate({
  length: 12,       // longueur du mot de passe
  numbers: true,    // inclure des chiffres
  symbols: true,    // inclure des symboles
  uppercase: true,  // inclure des majuscules
  lowercase: true   // inclure des minuscules
});

// 3. Afficher le mot de passe dans la console
console.log("Mot de passe généré :", password);
