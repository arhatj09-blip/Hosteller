// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 60,
        behavior: 'smooth'
      });
    }
  });
});

// Simple alert for demo buttons
function checkAvail(roomType) {
  alert(`Checking availability for: ${roomType}`);
}

// ------- IMAGE GALLERY SLIDER -------
let galleryIndex = 0;
showGalleryImage(galleryIndex);

function showGalleryImage(n) {
  let slides = document.getElementsByClassName("gallery-slide");
  if (slides.length === 0) return;

  if (n >= slides.length) galleryIndex = 0;
  if (n < 0) galleryIndex = slides.length - 1;

  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  slides[galleryIndex].style.display = "block";
}

function nextImage() {
  galleryIndex += 1;
  showGalleryImage(galleryIndex);
}

function prevImage() {
  galleryIndex -= 1;
  showGalleryImage(galleryIndex);
}

// ---------- FILTERING SYSTEM FOR EXPLORE PAGE ----------
function collectFilters() {
  const text = document.getElementById('searchText')?.value.trim().toLowerCase() || '';
  const type = document.getElementById('typeFilter')?.value || '';
  const gender = document.getElementById('genderFilter')?.value || '';
  const min = parseInt(document.getElementById('minPrice')?.value || '') || 0;
  const maxVal = document.getElementById('maxPrice')?.value || '';
  const max = maxVal === '' ? Infinity : parseInt(maxVal);
  return { text, type, gender, min, max };
}

function matchesFilters(card, filters) {
  // Text check
  if (filters.text) {
    const name = (card.querySelector('h3')?.textContent || '').toLowerCase();
    const address = (card.querySelector('.address')?.textContent || '').toLowerCase();
    if (!name.includes(filters.text) && !address.includes(filters.text)) return false;
  }

  // Type check
  if (filters.type) {
    const t = card.dataset.type || '';
    if (t !== filters.type) return false;
  }

  // Gender check
  if (filters.gender) {
    const g = card.dataset.gender || '';
    if (g !== filters.gender) return false;
  }

  // Price check
  const price = parseInt(card.dataset.price || '0');
  if (price < filters.min) return false;
  if (filters.max !== Infinity && price > filters.max) return false;

  return true;
}

function applyFilters() {
  const grid = document.querySelector('.hostel-grid');
  if (!grid) return;
  const filters = collectFilters();
  const cards = Array.from(grid.querySelectorAll('.hostel-card'));

  let visibleCount = 0;
  for (const card of cards) {
    if (matchesFilters(card, filters)) {
      card.style.display = '';
      visibleCount++;
    } else {
      card.style.display = 'none';
    }
  }

  let msg = document.getElementById('noResultsMsg');
  if (!msg) {
    msg = document.createElement('div');
    msg.id = 'noResultsMsg';
    msg.style.textAlign = 'center';
    msg.style.padding = '18px';
    msg.style.color = '#666';
    document.querySelector('.hostels')?.appendChild(msg);
  }
  msg.textContent = visibleCount === 0 ? 'No hostels found for your filters.' : '';
}

document.addEventListener('DOMContentLoaded', function () {
  const inputs = ['searchText', 'typeFilter', 'genderFilter', 'minPrice', 'maxPrice'];
  for (const id of inputs) {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', applyFilters);
  }

  const resetBtn = document.getElementById('resetFilters');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      document.getElementById('searchText').value = '';
      document.getElementById('typeFilter').value = '';
      document.getElementById('genderFilter').value = '';
      document.getElementById('minPrice').value = '';
      document.getElementById('maxPrice').value = '';
      applyFilters();
    });
  }

  applyFilters();
});

// ---------- SMOOTH ANIMATION FILTERING ----------
document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.hostel-card');

  // Animate on initial load
  cards.forEach((card, index) => {
    setTimeout(() => card.classList.add('visible'), index * 100);
  });
});

// Enhance existing applyFilters() to fade smoothly
const originalApplyFilters = applyFilters;
applyFilters = function () {
  const grid = document.querySelector('.hostel-grid');
  if (!grid) return;
  const filters = collectFilters();
  const cards = Array.from(grid.querySelectorAll('.hostel-card'));

  let visibleCount = 0;
  for (const card of cards) {
    if (matchesFilters(card, filters)) {
      card.classList.remove('hide');
      setTimeout(() => card.classList.add('visible'), 50);
      card.style.display = '';
      visibleCount++;
    } else {
      card.classList.remove('visible');
      card.classList.add('hide');
      setTimeout(() => (card.style.display = 'none'), 400);
    }
  }

  let msg = document.getElementById('noResultsMsg');
  if (!msg) {
    msg = document.createElement('div');
    msg.id = 'noResultsMsg';
    msg.style.textAlign = 'center';
    msg.style.padding = '18px';
    msg.style.color = '#666';
    document.querySelector('.hostels')?.appendChild(msg);
  }
  msg.textContent = visibleCount === 0 ? 'No hostels found for your filters.' : '';
};