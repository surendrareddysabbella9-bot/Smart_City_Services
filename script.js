// ========== SMART CITY SERVICES — Main Script ==========

// ---------- Worker Data (Mock) ----------
const workersData = [
  { id: 1, name: "Rajesh Kumar", service: "Electrician", avatar: "⚡", rating: 4.8, reviews: 156, experience: 12, city: "Hyderabad", baseRate: 350, verified: true, teamEligible: false },
  { id: 2, name: "Suresh Reddy", service: "Construction", avatar: "🏗️", rating: 4.6, reviews: 203, experience: 15, city: "Bangalore", baseRate: 400, verified: true, teamEligible: true },
  { id: 3, name: "Venkat Rao", service: "Plumber", avatar: "🔧", rating: 4.3, reviews: 89, experience: 7, city: "Chennai", baseRate: 300, verified: true, teamEligible: false },
  { id: 4, name: "Anil Sharma", service: "Painter", avatar: "🎨", rating: 4.9, reviews: 312, experience: 18, city: "Delhi", baseRate: 380, verified: true, teamEligible: true },
  { id: 5, name: "Manoj Patel", service: "Construction", avatar: "🏗️", rating: 4.1, reviews: 67, experience: 4, city: "Ahmedabad", baseRate: 400, verified: true, teamEligible: true },
  { id: 6, name: "Ravi Shankar", service: "Healthcare", avatar: "🏥", rating: 4.7, reviews: 145, experience: 10, city: "Mumbai", baseRate: 500, verified: true, teamEligible: false },
  { id: 7, name: "Deepak Singh", service: "Maintenance", avatar: "🛠️", rating: 4.4, reviews: 98, experience: 6, city: "Pune", baseRate: 320, verified: true, teamEligible: true },
  { id: 8, name: "Kiran Verma", service: "Electrician", avatar: "⚡", rating: 3.9, reviews: 45, experience: 3, city: "Jaipur", baseRate: 350, verified: true, teamEligible: false },
  { id: 9, name: "Sanjay Mishra", service: "Plumber", avatar: "🔧", rating: 4.5, reviews: 178, experience: 9, city: "Lucknow", baseRate: 300, verified: true, teamEligible: false },
  { id: 10, name: "Prakash Joshi", service: "Painter", avatar: "🎨", rating: 4.2, reviews: 76, experience: 5, city: "Kolkata", baseRate: 380, verified: true, teamEligible: true },
  { id: 11, name: "Arjun Nair", service: "Construction", avatar: "🏗️", rating: 4.7, reviews: 234, experience: 14, city: "Kochi", baseRate: 400, verified: true, teamEligible: true },
  { id: 12, name: "Dinesh Gupta", service: "Healthcare", avatar: "🏥", rating: 4.0, reviews: 52, experience: 3, city: "Bhopal", baseRate: 500, verified: true, teamEligible: false },
];

// ---------- Pricing Engine ----------
function getExperienceTier(years) {
  if (years <= 3) return { name: "Junior", multiplier: 1.0, class: "tier-junior" };
  if (years <= 7) return { name: "Mid-Level", multiplier: 1.15, class: "tier-mid" };
  if (years <= 12) return { name: "Senior", multiplier: 1.35, class: "tier-senior" };
  return { name: "Expert", multiplier: 1.55, class: "tier-expert" };
}

function calculatePrice(baseRate, rating, experience) {
  const tier = getExperienceTier(experience);
  const ratingMultiplier = 1 + (rating - 3) * 0.15;
  return Math.round(baseRate * ratingMultiplier * tier.multiplier);
}

function calculateTeamPrice(individualPrice, teamSize) {
  const discount = 0.9; // 10% team discount
  return Math.round(individualPrice * teamSize * discount);
}

// ---------- Star Rating HTML ----------
function renderStars(rating) {
  let html = '';
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  for (let i = 0; i < full; i++) html += '<span class="star">★</span>';
  if (half) html += '<span class="star">★</span>';
  for (let i = 0; i < empty; i++) html += '<span class="star empty">★</span>';
  return html;
}

// ---------- Worker Card HTML ----------
function renderWorkerCard(worker) {
  const tier = getExperienceTier(worker.experience);
  const price = calculatePrice(worker.baseRate, worker.rating, worker.experience);
  return `
    <div class="worker-card reveal">
      <div class="worker-header">
        <div class="worker-avatar">${worker.avatar}</div>
        <div class="worker-info">
          <h3>${worker.name} <span class="verified-badge">✓ Verified</span></h3>
          <div class="worker-service">${worker.service}</div>
        </div>
      </div>
      <div class="worker-body">
        <div class="worker-rating">
          <div class="stars">${renderStars(worker.rating)}</div>
          <span class="rating-value">${worker.rating}</span>
          <span class="rating-count">(${worker.reviews} reviews)</span>
        </div>
        <div class="worker-details">
          <div class="detail-item">
            <div class="detail-label">Experience</div>
            <div class="detail-value">${worker.experience} Years</div>
            <span class="experience-tier ${tier.class}">${tier.name}</span>
          </div>
          <div class="detail-item">
            <div class="detail-label">Price / Hour</div>
            <div class="detail-value price">₹${price}</div>
          </div>
        </div>
      </div>
      <div class="worker-footer">
        <a href="booking.html?worker=${worker.id}" class="btn btn-primary btn-sm">Book Now</a>
        ${worker.teamEligible ? `<a href="booking.html?worker=${worker.id}&team=true" class="btn btn-team btn-sm">Book Team</a>` : ''}
      </div>
    </div>
  `;
}

// ---------- Render Workers (for workers.html) ----------
function renderWorkers(filter = {}) {
  const container = document.getElementById('workers-container');
  if (!container) return;

  let filtered = [...workersData];

  if (filter.service && filter.service !== 'all') {
    filtered = filtered.filter(w => w.service === filter.service);
  }
  if (filter.sortBy === 'rating-high') filtered.sort((a, b) => b.rating - a.rating);
  else if (filter.sortBy === 'rating-low') filtered.sort((a, b) => a.rating - b.rating);
  else if (filter.sortBy === 'price-high') {
    filtered.sort((a, b) => calculatePrice(b.baseRate, b.rating, b.experience) - calculatePrice(a.baseRate, a.rating, a.experience));
  } else if (filter.sortBy === 'price-low') {
    filtered.sort((a, b) => calculatePrice(a.baseRate, a.rating, a.experience) - calculatePrice(b.baseRate, b.rating, b.experience));
  } else if (filter.sortBy === 'experience') {
    filtered.sort((a, b) => b.experience - a.experience);
  }

  container.innerHTML = filtered.map(renderWorkerCard).join('');
  initRevealAnimations();
}

// ---------- Featured Workers (for index.html) ----------
function renderFeaturedWorkers() {
  const container = document.getElementById('featured-workers');
  if (!container) return;
  const featured = workersData.filter(w => w.rating >= 4.5).slice(0, 4);
  container.innerHTML = featured.map(renderWorkerCard).join('');
}

// ---------- Booking Page Logic ----------
function initBookingPage() {
  const toggleBtns = document.querySelectorAll('.toggle-option');
  const teamSizeGroup = document.getElementById('team-size-group');
  const teamSizeBtns = document.querySelectorAll('.team-size-btn');
  const summaryEl = document.getElementById('booking-summary');

  if (!toggleBtns.length) return;

  let bookingType = 'individual';
  let teamSize = 2;
  let selectedService = '';

  // Check URL params
  const params = new URLSearchParams(window.location.search);
  if (params.get('team') === 'true') {
    bookingType = 'team';
    toggleBtns.forEach(btn => btn.classList.remove('active'));
    document.querySelector('[data-type="team"]')?.classList.add('active');
    teamSizeGroup?.classList.add('visible');
  }

  // Toggle handler
  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      toggleBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      bookingType = btn.dataset.type;
      if (bookingType === 'team') {
        teamSizeGroup?.classList.add('visible');
      } else {
        teamSizeGroup?.classList.remove('visible');
      }
      updateSummary();
    });
  });

  // Team size handler
  teamSizeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      teamSizeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      teamSize = parseInt(btn.dataset.size);
      updateSummary();
    });
  });

  // Services that do NOT support team booking
  const noTeamServices = ['Healthcare'];

  // Service selection handler
  const serviceSelect = document.getElementById('service-select');
  if (serviceSelect) {
    serviceSelect.addEventListener('change', () => {
      selectedService = serviceSelect.value;
      // Hide team toggle for services that don't support teams
      const teamToggleBtn = document.querySelector('[data-type="team"]');
      if (noTeamServices.includes(selectedService)) {
        // Force individual mode
        bookingType = 'individual';
        toggleBtns.forEach(b => b.classList.remove('active'));
        document.querySelector('[data-type="individual"]')?.classList.add('active');
        teamSizeGroup?.classList.remove('visible');
        if (teamToggleBtn) {
          teamToggleBtn.style.opacity = '0.4';
          teamToggleBtn.style.pointerEvents = 'none';
          teamToggleBtn.title = 'Team booking not available for this service';
        }
      } else {
        if (teamToggleBtn) {
          teamToggleBtn.style.opacity = '1';
          teamToggleBtn.style.pointerEvents = 'auto';
          teamToggleBtn.title = '';
        }
      }
      updateSummary();
    });
  }

  function updateSummary() {
    if (!summaryEl) return;
    const service = selectedService || 'Construction';
    const avgWorker = workersData.find(w => w.service === service) || workersData[0];
    const basePrice = calculatePrice(avgWorker.baseRate, avgWorker.rating, avgWorker.experience);
    let total = basePrice;
    let discount = 0;

    let html = `
      <div class="summary-row"><span class="label">Service</span><span class="value">${service || 'Select a service'}</span></div>
      <div class="summary-row"><span class="label">Booking Type</span><span class="value">${bookingType === 'team' ? '👥 Team' : '👤 Individual'}</span></div>
      <div class="summary-row"><span class="label">Est. Rate / Hour</span><span class="value">₹${basePrice}</span></div>
    `;

    if (bookingType === 'team') {
      total = calculateTeamPrice(basePrice, teamSize);
      discount = (basePrice * teamSize) - total;
      html += `
        <div class="summary-row"><span class="label">Team Size</span><span class="value">${teamSize} Workers</span></div>
        <div class="summary-row"><span class="label">Team Discount</span><span class="value"><span class="discount-badge">-10% OFF</span></span></div>
        <div class="summary-row"><span class="label">You Save</span><span class="value" style="color:var(--accent-4)">₹${discount}</span></div>
      `;
    }

    html += `
      <div class="summary-row summary-total">
        <span class="label" style="font-weight:700">Total / Hour</span>
        <span class="value">₹${total}</span>
      </div>
    `;

    summaryEl.innerHTML = html;
  }

  updateSummary();

  // Form submission
  const form = document.getElementById('booking-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const bookingId = 'SCS-' + Date.now().toString(36).toUpperCase();
      document.getElementById('booking-id').textContent = bookingId;
      document.getElementById('confirmation-modal').classList.add('active');
    });
  }
}

// ---------- Modal Close ----------
function closeModal(id) {
  document.getElementById(id)?.classList.remove('active');
}

// ---------- Navbar ----------
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
  });

  hamburger?.addEventListener('click', () => {
    navLinks?.classList.toggle('open');
  });

  // Close mobile menu on link click
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks?.classList.remove('open');
    });
  });
}

// ---------- Active Nav Link ----------
function setActiveNavLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

// ---------- Scroll Reveal Animations ----------
function initRevealAnimations() {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  reveals.forEach(el => observer.observe(el));
}

// ---------- Workers Page Filters ----------
function initFilters() {
  const serviceFilter = document.getElementById('filter-service');
  const sortFilter = document.getElementById('filter-sort');

  if (!serviceFilter || !sortFilter) return;

  function applyFilters() {
    renderWorkers({
      service: serviceFilter.value,
      sortBy: sortFilter.value
    });
  }

  serviceFilter.addEventListener('change', applyFilters);
  sortFilter.addEventListener('change', applyFilters);
}

// ---------- Counter Animation ----------
function animateCounters() {
  const counters = document.querySelectorAll('[data-count]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.dataset.count);
        const suffix = entry.target.dataset.suffix || '';
        let current = 0;
        const increment = target / 60;
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          entry.target.textContent = Math.floor(current).toLocaleString() + suffix;
        }, 20);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

// ---------- Init ----------
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  setActiveNavLink();
  renderFeaturedWorkers();
  renderWorkers();
  initFilters();
  initBookingPage();
  initRevealAnimations();
  animateCounters();
});
