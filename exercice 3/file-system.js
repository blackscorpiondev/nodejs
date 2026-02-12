// 1. Importer le module fs
const fs = require("fs");

// 2. Lire le fichier welcome.txt
fs.readFile("welcome.txt", "utf-8", (err, data) => {
  // 3. Vérifier s'il y a une erreur
  if (err) {
    console.error("Erreur lors de la lecture du fichier :", err);
    return;
  }
  // 4. Afficher le contenu du fichier
  console.log("Contenu du fichier :", data);
});
