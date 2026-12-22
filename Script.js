const form = document.getElementById('rdv-form');
const rdvList = document.getElementById('rdv-list');
const searchInput = document.getElementById('search-input');
const filterCategory = document.getElementById('filter-category');

// Charger les rendez-vous depuis localStorage
let appointments = JSON.parse(localStorage.getItem('appointments')) || [];

function saveAppointments() {
  localStorage.setItem('appointments', JSON.stringify(appointments));
}

function renderAppointments() {
  const searchTerm = searchInput.value.toLowerCase();
  const selectedCategory = filterCategory.value;

  const filtered = appointments
    .filter(item => {
      const matchesSearch =
        item.title.toLowerCase().includes(searchTerm) ||
        item.description.toLowerCase().includes(searchTerm) ||
        item.location.toLowerCase().includes(searchTerm);
      const matchesCategory =
        selectedCategory === 'Tous' || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => new Date(`${a.date}T${a.time}`) - new Date(`${b.date}T${b.time}`));

  if (filtered.length === 0) {
    rdvList.innerHTML = `<div class="empty-state">Aucun rendez-vous trouvé. Ajoutes-en un à gauche !</div>`;
    return;
  }

  rdvList.innerHTML = filtered.map(item => `
    <article class="rdv-card">
      ${item.image ? `<img src="${item.image}" alt="${item.title}" class="rdv-img">` : ''}
      <div class="rdv-content">
        <div class="rdv-header">
          <h3 class="rdv-title">${escapeHtml(item.title)}</h3>
          <span class="badge">${escapeHtml(item.category)}</span>
        </div>
        <div class="rdv-meta">
          📅 ${formatDate(item.date)} à ${escapeHtml(item.time)}
          ${item.location ? ` • 📍 ${escapeHtml(item.location)}` : ''}
        </div>
        ${item.description ? `<p class="rdv-desc">${escapeHtml(item.description)}</p>` : ''}
        <button class="btn-delete" onclick="deleteAppointment(${item.id})">Supprimer</button>
      </div>
    </article>
  `).join('');
}

// Convertir une image locale en Base64
function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const fileInput = document.getElementById('image-file');
  const urlInput = document.getElementById('image-url').value.trim();
  let imageData = urlInput || '';

  if (fileInput.files && fileInput.files[0]) {
    imageData = await readFileAsBase64(fileInput.files[0]);
  }

  const newAppointment = {
    id: Date.now(),
    title: document.getElementById('title').value.trim(),
    date: document.getElementById('date').value,
    time: document.getElementById('time').value,
    category: document.getElementById('category').value,
    location: document.getElementById('location').value.trim(),
    description: document.getElementById('description').value.trim(),
    image: imageData
  };

  appointments.push(newAppointment);
  saveAppointments();
  renderAppointments();
  form.reset();
});

function deleteAppointment(id) {
  appointments = appointments.filter(item => item.id !== id);
  saveAppointments();
  renderAppointments();
}

function formatDate(dateStr) {
  const [year, month, day] = dateStr.split('-');
  return `${day}/${month}/${year}`;
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

searchInput.addEventListener('input', renderAppointments);
filterCategory.addEventListener('change', renderAppointments);

// Affichage initial
renderAppointments();
