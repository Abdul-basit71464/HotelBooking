/**
 * HotelBooking.com - Interactive Application Logic
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initNavTabs();
  initSearchConsole();
  initGuestPopover();
  initLocationDropdown();
  initPropertyCarousel();
  initFavoritesToggle();
  initModals();
  initCategoryFilters();
  initDestinationCards();
});

/* ================= 0. MOBILE MENU TOGGLE ================= */
function initMobileMenu() {
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const headerUtilities = document.getElementById('headerUtilities');
  const mobileMenuIcon = document.getElementById('mobileMenuIcon');

  if (mobileMenuToggle && headerUtilities) {
    mobileMenuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      headerUtilities.classList.toggle('active');
      const isOpen = headerUtilities.classList.contains('active');
      if (mobileMenuIcon) {
        mobileMenuIcon.className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
      }
    });

    document.addEventListener('click', (e) => {
      if (!headerUtilities.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
        headerUtilities.classList.remove('active');
        if (mobileMenuIcon) {
          mobileMenuIcon.className = 'fa-solid fa-bars';
        }
      }
    });
  }
}

/* ================= 1. NAV TABS SWITCHING ================= */
function initNavTabs() {
  const navTabLinks = document.querySelectorAll('.nav-tab-link');

  navTabLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      navTabLinks.forEach(item => item.classList.remove('active'));
      link.classList.add('active');

      const tab = link.getAttribute('data-tab');
      console.log(`Switched tab to: ${tab}`);
    });
  });
}

/* ================= 2. SEARCH CONSOLE & DROPDOWNS ================= */
function initSearchConsole() {
  const searchForm = document.getElementById('searchForm');
  const locationInput = document.getElementById('locationInput');
  const datesValueDisplay = document.getElementById('datesValueDisplay');
  const datesField = document.getElementById('datesField');

  // Simulated date selector state change
  if (datesField) {
    datesField.addEventListener('click', () => {
      const presets = [
        "Thu 14 Aug — Tue 19 Aug",
        "Fri 22 Aug — Sun 24 Aug",
        "Wed 02 Sep — Mon 07 Sep",
        "Sat 10 Oct — Sat 17 Oct"
      ];
      const current = datesValueDisplay.textContent;
      const nextIndex = (presets.indexOf(current) + 1) % presets.length;
      datesValueDisplay.textContent = presets[nextIndex];
      
      showToast(`Selected dates: ${presets[nextIndex]}`);
    });
  }

  if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const loc = locationInput.value || 'Lahore, Pakistan';
      const dates = datesValueDisplay.textContent;
      const guests = document.getElementById('guestsValueDisplay').textContent;

      showToast(`Searching properties in ${loc} for ${dates} (${guests})`);
    });
  }
}

/* Location Autocomplete Dropdown */
function initLocationDropdown() {
  const locationField = document.getElementById('locationField');
  const locationInput = document.getElementById('locationInput');
  const locationDropdown = document.getElementById('locationDropdown');
  const dropdownItems = document.querySelectorAll('.dropdown-item');

  if (locationField && locationInput && locationDropdown) {
    locationInput.addEventListener('focus', () => {
      locationDropdown.classList.add('active');
    });

    locationInput.addEventListener('input', () => {
      locationDropdown.classList.add('active');
    });

    dropdownItems.forEach(item => {
      item.addEventListener('click', (e) => {
        e.stopPropagation();
        const selectedVal = item.getAttribute('data-value');
        locationInput.value = selectedVal;
        locationDropdown.classList.remove('active');
      });
    });

    document.addEventListener('click', (e) => {
      if (!locationField.contains(e.target)) {
        locationDropdown.classList.remove('active');
      }
    });
  }
}

/* Guest Counter Popover */
function initGuestPopover() {
  const guestsField = document.getElementById('guestsField');
  const guestsPopover = document.getElementById('guestsPopover');
  const guestsValueDisplay = document.getElementById('guestsValueDisplay');
  const guestsDoneBtn = document.getElementById('guestsDoneBtn');

  // Counters
  let adults = 2;
  let children = 0;
  let rooms = 1;

  const adultCount = document.getElementById('adultCount');
  const childCount = document.getElementById('childCount');
  const roomCount = document.getElementById('roomCount');

  const adultMinusBtn = document.getElementById('adultMinusBtn');
  const adultPlusBtn = document.getElementById('adultPlusBtn');
  const childMinusBtn = document.getElementById('childMinusBtn');
  const childPlusBtn = document.getElementById('childPlusBtn');
  const roomMinusBtn = document.getElementById('roomMinusBtn');
  const roomPlusBtn = document.getElementById('roomPlusBtn');

  function updateGuestDisplay() {
    adultCount.textContent = adults;
    childCount.textContent = children;
    roomCount.textContent = rooms;

    guestsValueDisplay.textContent = `${adults} adult${adults > 1 ? 's' : ''} · ${children} child${children !== 1 ? 'ren' : ''} · ${rooms} room${rooms > 1 ? 's' : ''}`;

    adultMinusBtn.disabled = adults <= 1;
    childMinusBtn.disabled = children <= 0;
    roomMinusBtn.disabled = rooms <= 1;
  }

  if (guestsField && guestsPopover) {
    guestsField.addEventListener('click', (e) => {
      if (!guestsPopover.contains(e.target)) {
        guestsPopover.classList.toggle('active');
      }
    });

    document.addEventListener('click', (e) => {
      if (!guestsField.contains(e.target)) {
        guestsPopover.classList.remove('active');
      }
    });

    if (guestsDoneBtn) {
      guestsDoneBtn.addEventListener('click', () => {
        guestsPopover.classList.remove('active');
      });
    }

    // Plus/Minus Handlers
    adultPlusBtn.addEventListener('click', () => { adults++; updateGuestDisplay(); });
    adultMinusBtn.addEventListener('click', () => { if (adults > 1) adults--; updateGuestDisplay(); });

    childPlusBtn.addEventListener('click', () => { children++; updateGuestDisplay(); });
    childMinusBtn.addEventListener('click', () => { if (children > 0) children--; updateGuestDisplay(); });

    roomPlusBtn.addEventListener('click', () => { rooms++; updateGuestDisplay(); });
    roomMinusBtn.addEventListener('click', () => { if (rooms > 1) rooms--; updateGuestDisplay(); });
  }
}

/* ================= 3. PROPERTY CAROUSEL ================= */
function initPropertyCarousel() {
  const carousel = document.getElementById('propertyCarousel');
  const prevBtn = document.getElementById('carouselPrevBtn');
  const nextBtn = document.getElementById('carouselNextBtn');

  if (carousel && prevBtn && nextBtn) {
    const scrollAmount = 300;

    prevBtn.addEventListener('click', () => {
      carousel.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });

    nextBtn.addEventListener('click', () => {
      carousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });
  }
}

/* ================= 4. FAVORITES HEART TOGGLE ================= */
function initFavoritesToggle() {
  const heartBtns = document.querySelectorAll('.fav-heart-btn');

  heartBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      btn.classList.toggle('active');
      const isFav = btn.classList.contains('active');
      
      const icon = btn.querySelector('i');
      if (isFav) {
        icon.className = 'fa-solid fa-heart';
        showToast('Saved to your Favorites list!');
      } else {
        icon.className = 'fa-regular fa-heart';
        showToast('Removed from Favorites.');
      }
    });
  });
}

/* ================= 5. MODALS (SIGN IN & PROPERTY LIGHTBOX) ================= */
function initModals() {
  const signInModal = document.getElementById('signInModal');
  const signInBtn = document.getElementById('signInBtn');
  const ctaSignInBtn = document.getElementById('ctaSignInBtn');
  const closeSignInModal = document.getElementById('closeSignInModal');

  const propertyModal = document.getElementById('propertyModal');
  const closePropertyModal = document.getElementById('closePropertyModal');
  const modalPropertyContent = document.getElementById('modalPropertyContent');

  // Open Sign In
  const openSignIn = () => signInModal.classList.add('active');
  const closeSignIn = () => signInModal.classList.remove('active');

  if (signInBtn) signInBtn.addEventListener('click', openSignIn);
  if (ctaSignInBtn) ctaSignInBtn.addEventListener('click', openSignIn);
  if (closeSignInModal) closeSignInModal.addEventListener('click', closeSignIn);

  // Property Details Modal Handler
  const propertyCards = document.querySelectorAll('.property-card');
  const propertyData = {
    "1": {
      title: "The Nishat Hotel & Suites",
      location: "Gulberg III, Lahore, Pakistan",
      type: "Boutique Luxury Hotel",
      rating: "9.7",
      ratingText: "Exceptional (1,420 reviews)",
      price: "Rs 35,000",
      img: "images/prop_soho.png",
      description: "Experience world-class hospitality in the heart of Gulberg, Lahore with executive suites, fine dining, indoor pool, high-speed Wi-Fi, and 24/7 concierge.",
      features: ["Free High-speed Wi-Fi", "MM Alam Road 2 min walk", "Air Conditioning & Heating", "Executive Lounge", "Indoor Pool & Gym", "Complimentary Breakfast"]
    },
    "2": {
      title: "Islamabad Serena Heritage Retreat",
      location: "F-6 / Margalla Hills, Islamabad, Pakistan",
      type: "Luxury Heritage Resort",
      rating: "9.8",
      ratingText: "Superb (1,840 reviews)",
      price: "Rs 42,000",
      img: "images/prop_kensington.png",
      description: "A prestigious 5-star sanctuary at the foot of Margalla Hills featuring traditional Islamic architecture, lush gardens, spa, and fine dining.",
      features: ["Margalla Hills Panorama", "Maisha Spa & Health Club", "Superking Beds", "Nespresso Coffee Machine", "Valet Parking & Security", "Airport Shuttle"]
    },
    "3": {
      title: "Luxus Hunza Attabad Lake Chalet",
      location: "Attabad Lake, Hunza Valley, Gilgit-Baltistan",
      type: "Lakefront Alpine Chalet",
      rating: "9.9",
      ratingText: "Exceptional (960 reviews)",
      price: "Rs 28,500",
      img: "images/category_villas.png",
      description: "Stunning lakefront wooden chalets overlooking the turquoise waters of Attabad Lake with private balcony, campfire pit, and Karakoram mountain views.",
      features: ["Attabad Lake Balcony", "Panoramic Glass Walls", "Free On-site Parking", "Local Organic Breakfast", "Jet Ski & Boating", "Heated Bedrooms"]
    },
    "4": {
      title: "Skardu Shangrila Lake Resort",
      location: "Kachura Lake, Skardu, Gilgit-Baltistan",
      type: "Mountain Lake Cottage",
      rating: "9.6",
      ratingText: "Superb (1,120 reviews)",
      price: "Rs 24,000",
      img: "images/category_apartments.png",
      description: "Iconic pagoda-style resort cottages nestled beside Lower Kachura Lake with pine tree forest surroundings, boating deck, and trout dining.",
      features: ["Kachura Lake Access", "Pine Forest Setting", "Traditional Restaurant", "24/7 Power Backup", "Airport Transfer", "Tour Guide Desk"]
    },
    "5": {
      title: "Karachi Mövenpick Ocean Suite",
      location: "Clifton / Sea View, Karachi, Pakistan",
      type: "Oceanfront Executive Suite",
      rating: "9.5",
      ratingText: "Exceptional (1,350 reviews)",
      price: "Rs 38,000",
      img: "images/category_resorts.png",
      description: "Modern oceanfront city hotel suite with views of the Arabian Sea, rooftop pool, international dining, and direct access to Karachi business district.",
      features: ["Arabian Sea View", "Rooftop Swimming Pool", "Seaside Balcony", "EV Charger Station", "24/7 In-Room Dining", "Executive Lounge"]
    }
  };

  propertyCards.forEach(card => {
    card.addEventListener('click', () => {
      const id = card.getAttribute('data-id');
      const data = propertyData[id] || propertyData["1"];

      modalPropertyContent.innerHTML = `
        <img src="${data.img}" alt="${data.title}" class="modal-prop-img">
        <div class="modal-prop-details">
          <div>
            <span class="prop-type-tag" style="position:static; display:inline-block; margin-bottom:0.6rem;">${data.type}</span>
            <h2 class="modal-prop-title">${data.title}</h2>
            <p class="modal-prop-location"><i class="fa-solid fa-location-dot"></i> ${data.location}</p>
            
            <div class="prop-rating-row" style="margin: 1.2rem 0;">
              <div class="rating-badge">${data.rating}</div>
              <div class="rating-text">
                <span class="rating-label">${data.ratingText}</span>
              </div>
            </div>

            <p style="color: var(--text-muted); font-size: 0.92rem; line-height: 1.5; margin-bottom: 1.2rem;">${data.description}</p>
            
            <div class="modal-prop-features">
              ${data.features.map(f => `<div class="feature-item"><i class="fa-solid fa-circle-check"></i> <span>${f}</span></div>`).join('')}
            </div>
          </div>

          <div style="border-top: 1px solid var(--border-color); padding-top: 1.2rem; display: flex; align-items: center; justify-content: space-between;">
            <div>
              <span style="font-size: 0.8rem; color: var(--text-muted);">Total per night</span>
              <div style="font-size: 1.6rem; font-weight: 800; color: var(--navy-primary);">${data.price}</div>
            </div>
            <button class="btn btn-primary-teal" onclick="alert('Proceeding to reservation checkout for ${data.title}');">Reserve Stay</button>
          </div>
        </div>
      `;

      propertyModal.classList.add('active');
    });
  });

  if (closePropertyModal) {
    closePropertyModal.addEventListener('click', () => {
      propertyModal.classList.remove('active');
    });
  }

  // Close modals on backdrop click
  [signInModal, propertyModal].forEach(modal => {
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          modal.classList.remove('active');
        }
      });
    }
  });
}

/* ================= 6. CATEGORY FILTERS ================= */
function initCategoryFilters() {
  const categoryCards = document.querySelectorAll('.category-card');

  categoryCards.forEach(card => {
    card.addEventListener('click', () => {
      const category = card.getAttribute('data-category');
      showToast(`Filtering stays by category: ${category}`);
      
      const locationInput = document.getElementById('locationInput');
      if (locationInput) {
        locationInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });
}

/* ================= 7. DESTINATION CARDS ================= */
function initDestinationCards() {
  const destCards = document.querySelectorAll('.dest-card');

  destCards.forEach(card => {
    card.addEventListener('click', () => {
      const city = card.getAttribute('data-city');
      const locationInput = document.getElementById('locationInput');
      if (locationInput) {
        locationInput.value = `${city}, Pakistan`;
        showToast(`Selected destination: ${city}`);
        
        // Scroll to search console
        document.querySelector('.search-console-wrapper').scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });
}

/* ================= TOAST NOTIFICATION UTILITY ================= */
function showToast(message) {
  let toast = document.getElementById('toastNotification');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toastNotification';
    toast.style.cssText = `
      position: fixed;
      bottom: 24px;
      right: 24px;
      background: #1A2B4C;
      color: #ffffff;
      padding: 0.85rem 1.4rem;
      border-radius: 12px;
      box-shadow: 0 10px 25px rgba(0,0,0,0.2);
      font-size: 0.9rem;
      font-weight: 600;
      z-index: 2000;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      gap: 0.6rem;
      border-left: 4px solid #00A896;
    `;
    document.body.appendChild(toast);
  }

  toast.innerHTML = `<i class="fa-solid fa-circle-info" style="color: #00A896;"></i> <span>${message}</span>`;
  toast.style.opacity = '1';
  toast.style.transform = 'translateY(0)';

  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
  }, 3200);
}
