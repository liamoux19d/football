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

  const destinataire = 'contact@exemple.fr'; // Remplace par son email
  const sujet = encodeURIComponent(`Demande de RDV : ${service} - ${name}`);
  const corps = encodeURIComponent(
    `Bonjour,\n\nNom : ${name}\nEmail : ${email}\nTéléphone : ${phone}\nSéance : ${service}\nDate souhaitée : ${date}\nMessage : ${message || 'Aucun'}`
  );

  window.location.href = `mailto:${destinataire}?subject=${sujet}&body=${corps}`;
  feedback.textContent = "Merci ! Votre demande est prête dans votre messagerie.";
  bookingForm.reset();
});
