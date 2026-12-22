const bookingForm = document.getElementById('booking-form');
const feedback = document.getElementById('form-feedback');

bookingForm.addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const service = document.getElementById('service').value;
  const date = document.getElementById('date').value;
  const message = document.getElementById('message').value.trim();

  // Remplace par la vraie adresse email de ta maman
  const destinataire = 'contact@exemple.fr';
  const sujet = encodeURIComponent(`Demande de rendez-vous : ${service} - ${name}`);
  const corps = encodeURIComponent(
    `Bonjour,\n\nJe souhaite prendre un rendez-vous.\n\n` +
    `- Nom : ${name}\n` +
    `- Email : ${email}\n` +
    `- Téléphone : ${phone}\n` +
    `- Séance : ${service}\n` +
    `- Date souhaitée : ${date}\n` +
    `- Message : ${message || 'Aucun'}\n\nMerci !`
  );

  // Ouvre l'application mail de l'utilisateur avec le message déjà rempli
  window.location.href = `mailto:${destinataire}?subject=${sujet}&body=${corps}`;

  feedback.textContent = "Merci ! Votre demande est prête dans votre messagerie.";
  bookingForm.reset();
});
