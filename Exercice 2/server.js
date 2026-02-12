// 1. Importer le module http
const http = require("http");

// 2. Créer le serveur
const server = http.createServer((req, res) => {
  // Définir le type de contenu (HTML)
  res.writeHead(200, { "Content-Type": "text/html" });
  // Envoyer la réponse
  res.end("<h1>Hello Node !!!!</h1>");
});

// 3. Démarrer le serveur sur le port 3000
server.listen(3000, () => {
  console.log("Serveur démarré sur http://localhost:3000");
});
