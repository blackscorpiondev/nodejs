// 1. Importer Nodemailer
const nodemailer = require("nodemailer");

// 2. Configurer le transporteur SMTP
const transporter = nodemailer.createTransport({
  service: "gmail", // ou "outlook", "yahoo" selon ton fournisseur
  auth: {
    user: "",       //  adresse email
    pass: "" // mot de passe d’application
  }
});

// 3. Définir le message
const mailOptions = {
  from: "",       // expéditeur
  to: "",    // destinataire
  subject: "Test Node.js",           // sujet
  text: "Hello depuis Node.js !"     // contenu du message
};

// 4. Envoyer le message
transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    return console.log("Erreur d’envoi :", error);
  }
  console.log("Email envoyé :", info.response);
});
