// БУРГЕР-МЕНЮ
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');

if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => {
    mainNav.classList.toggle('open');
  });
}

// КОРЗИНА 
function getCart() {
  try {
    const raw = JSON.parse(localStorage.getItem('cart') || '[]');
    return Array.isArray(raw) ? raw : [];
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge() {
  const badge = document.getElementById('cartBadge');
  if (!badge) return;
  const cart = getCart();
  const totalQty = cart.reduce((sum, item) => sum + (item.qty || 0), 0);
  badge.textContent = totalQty;
  badge.style.display = totalQty > 0 ? 'flex' : 'none';
}

document.addEventListener('DOMContentLoaded', updateCartBadge);

//ГАЛЕРЕЯ НА ГЛАВНОЙ: слайдер
(function () {
  const grid = document.getElementById('galleryGrid');
  if (!grid) return;

  const images = Array.from(grid.querySelectorAll('img'));
  const lightbox = document.getElementById('galleryLightbox');
  const glImg = document.getElementById('glImg');
  const glClose = document.getElementById('glClose');
  const glPrev = document.getElementById('glPrev');
  const glNext = document.getElementById('glNext');

  let currentIndex = 0;

  function openAt(index) {
    currentIndex = (index + images.length) % images.length;
    glImg.src = images[currentIndex].src;
    glImg.alt = images[currentIndex].alt;
    lightbox.classList.add('open');
  }

  images.forEach((img, i) => {
    img.addEventListener('click', () => openAt(i));
  });

  glClose.addEventListener('click', () => lightbox.classList.remove('open'));
  glPrev.addEventListener('click', () => openAt(currentIndex - 1));
  glNext.addEventListener('click', () => openAt(currentIndex + 1));

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.remove('open');
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') lightbox.classList.remove('open');
    if (e.key === 'ArrowLeft') openAt(currentIndex - 1);
    if (e.key === 'ArrowRight') openAt(currentIndex + 1);
  });
})();



// RSVP
const rsvpModalEl = document.getElementById('rsvpModal');
const rsvpModal = (rsvpModalEl && typeof bootstrap !== 'undefined')
  ? new bootstrap.Modal(rsvpModalEl)
  : null;

document.querySelectorAll('.rsvp-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const { date, venue, city, time } = btn.dataset;

    const info = document.getElementById('rsvpInfo');
    if (info) info.innerHTML = `<strong>${date}</strong><br>${venue} @ ${time}<br>${city}`;

    const form = document.getElementById('rsvpForm');
    if (form) {
      form.reset();
      form.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));
    }

    const msg = document.getElementById('rsvpMsg');
    if (msg) msg.innerHTML = '';

    if (rsvpModal) rsvpModal.show();
  });
});

const rsvpForm = document.getElementById('rsvpForm');
if (rsvpForm) {
  rsvpForm.addEventListener('submit', e => {
    e.preventDefault();

    const name = document.getElementById('rsvpName');
    const email = document.getElementById('rsvpEmail');
    const guests = document.getElementById('rsvpGuests');
    const msg = document.getElementById('rsvpMsg');

    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let ok = true;

      [name, email, guests].forEach(el => el && el.classList.remove('is-invalid'));

    if (name.value.trim().length < 2) {
      name.classList.add('is-invalid'); ok = false;
    }
    if (!emailRe.test(email.value.trim())) {
      email.classList.add('is-invalid'); ok = false;
    }
    if (!guests.value) {
      guests.classList.add('is-invalid'); ok = false;
    }

    if (ok) {
      msg.innerHTML = '<div class="alert alert-success mb-0">Your RSVP is confirmed!</div>';
      rsvpForm.reset();
    } else {
      msg.innerHTML = '<div class="alert alert-danger mb-0">Please fix the errors.</div>';
    }
  });
}

// SHEET MUSIC открывание нот
document.querySelectorAll('.sheet-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const col = btn.closest('.sheet-col');
    const isOpen = col.classList.toggle('open');
    btn.setAttribute('aria-expanded', isOpen);
  });
});

// SHEET MUSIC: ЛАЙТБОКС
const scorePreviewImg = document.getElementById('scorePreviewImg');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

if (scorePreviewImg && lightbox) {
  scorePreviewImg.addEventListener('click', () => {
    lightboxImg.src = scorePreviewImg.src;
    lightboxImg.alt = scorePreviewImg.alt;
    lightbox.classList.add('open');
  });

  const closeLightbox = () => lightbox.classList.remove('open');

  lightboxClose.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
}


// STORE: ФИЛЬТРЫ 
(function () {
  const storePage = document.querySelector('.store-page');
  if (!storePage) return;

  const dropdowns = document.querySelectorAll('.filter-dropdown');

  dropdowns.forEach(dd => {
    const btn = dd.querySelector('.filter-btn');
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const wasOpen = dd.classList.contains('open');
      dropdowns.forEach(d => d.classList.remove('open'));
      if (!wasOpen) dd.classList.add('open');
      btn.setAttribute('aria-expanded', !wasOpen);
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.filter-dropdown')) {
      dropdowns.forEach(d => d.classList.remove('open'));
    }
  });

  const cards = document.querySelectorAll('.product-card');
  const countEl = document.getElementById('productCount');
  const stockChecks = document.querySelectorAll('.stock-check');
  const selectedLabel = document.querySelector('#availabilityFilter .filter-popover-title');
  const priceFrom = document.getElementById('priceFrom');
  const priceTo = document.getElementById('priceTo');

  function applyFilters() {
    const selectedStock = Array.from(stockChecks)
      .filter(c => c.checked)
      .map(c => c.value);

    if (selectedLabel) {
      selectedLabel.textContent = `${selectedStock.length} selected`;
    }

    const from = priceFrom && priceFrom.value !== '' ? parseFloat(priceFrom.value) : null;
    const to = priceTo && priceTo.value !== '' ? parseFloat(priceTo.value) : null;

    let visible = 0;

    cards.forEach(card => {
      const price = parseFloat(card.dataset.price);
      const stock = card.dataset.stock;

      let ok = true;

      if (selectedStock.length > 0 && !selectedStock.includes(stock)) ok = false;
      if (from !== null && price < from) ok = false;
      if (to !== null && price > to) ok = false;

      card.style.display = ok ? '' : 'none';
      if (ok) visible++;
    });

    if (countEl) {
      countEl.textContent = `${visible} product${visible === 1 ? '' : 's'}`;
    }
  }

  stockChecks.forEach(c => c.addEventListener('change', applyFilters));
  if (priceFrom) priceFrom.addEventListener('input', applyFilters);
  if (priceTo) priceTo.addEventListener('input', applyFilters);
})();



// PRODUCT PAGE 
(function () {
  const productPage = document.querySelector('.product-page');
  if (!productPage) return;

  const products = {
    'vinyl-1': {
      title: 'A Part Of Us Vinyl',
      note: '[PRE-ORDER]',
      fullTitle: 'A Part Of Us Vinyl [PRE-ORDER]',
      price: 30,
      image: 'media/A Part Of Us Vinyl1.avif',
      thumbs: [
        'media/A Part Of Us Vinyl1.avif',
        'media/A Part Of Us Vinyl2.avif',
        'media/A Part Of Us Vinyl3.avif'
      ],
      description: `
        <h3>Description:</h3>
        <ul>
          <li>You will receive tracking information as soon as your order ships from our warehouse.</li>
        </ul>

        <h3>Shipping Times:</h3>
        <p>This is a pre-order item. Please allow up to 12 weeks for processing time.</p>

        <h3>Tracklist:</h3>
        <ul>
          <li>A1 CONVERGING LINES (WITH ROBOT KOCH AND FOAM AND SAND)</li>
          <li>A2 EVERYTHING THAT REMAINS</li>
          <li>A3 INNER MOTION (WITH MALTE MARTEN)</li>
          <li>A4 SEEN IT ALL (WITH AARON AHRENDS)</li>
          <li>A5 ALWAYS</li>
          <li>B1 SHAPED WITH TWO HANDS (WITH SOHN)</li>
          <li>B2 AUGUST</li>
          <li>B3 BY CHANCE (WITH KAITLYN AURELIA SMITH)</li>
          <li>B4 SILENT REBELLION</li>
          <li>B5 END OF A CYCLE</li>
        </ul>
      `
    },
    'vinyl-2': {
      title: 'NO FEELING IS FINAL Vinyl',
      note: '',
      fullTitle: 'NO FEELING IS FINAL Vinyl',
      price: 35,
      image: 'media/NO FEELING IS FINAL1.avif',
      thumbs: [
        'media/NO FEELING IS FINAL1.avif',
        'media/NO FEELING IS FINAL2.avif',
        'media/NO FEELING IS FINAL3.avif',
        'media/NO FEELING IS FINAL4.avif',
        'media/NO FEELING IS FINAL5.avif'
      ],
      description: `
        <h3>Description:</h3>
        <ul>
          <li>You will receive tracking information as soon as your order ships from our warehouse.</li>
          <li>Includes an exclusive piano version of 'Sign' that will only be available on vinyl.</li>
        </ul>

        <h3>Shipping Times:</h3>
        <p>Please allow up to 3 weeks for processing time.</p>

        <h3>Tracklist:</h3>
        <ul>
          <li>A1 Hope</li>
          <li>A2 Calling</li>
          <li>A3 Evoke</li>
          <li>A4 Luna (with Recondite)</li>
          <li>B1 Sign</li>
          <li>B2 Bloom</li>
          <li>B3 Temporary</li>
          <li>B4 Sign (Piano Version)</li>
        </ul>
      `
    }
  };

  const params = new URLSearchParams(location.search);
  const id = params.get('id') || 'vinyl-1';
  const product = products[id] || products['vinyl-1'];

  const titleEl = document.getElementById('productTitle');
  const noteEl = document.getElementById('productTitleNote');

  if (titleEl && noteEl) {
    titleEl.firstChild.textContent = product.title + ' ';
    if (product.note) {
      noteEl.textContent = product.note;
      noteEl.style.display = 'block';
    } else {
      noteEl.style.display = 'none';
    }
  }

  const priceEl = document.getElementById('productPrice');
  if (priceEl) priceEl.textContent = `$${product.price.toFixed(2)} USD`;

  const mainImg = document.getElementById('mainProductImg');
  if (mainImg) mainImg.src = product.image;

  const descEl = document.getElementById('productDescription');
  if (descEl) descEl.innerHTML = product.description;

  const thumbsWrap = document.querySelector('.product-thumbs');
  if (thumbsWrap && product.thumbs) {
    thumbsWrap.innerHTML = product.thumbs.map((src, i) => `
      <img src="${src}" alt="thumb ${i + 1}" class="thumb ${i === 0 ? 'active' : ''}">
    `).join('');
  }

  document.querySelectorAll('.product-thumbs .thumb').forEach(thumb => {
    thumb.addEventListener('click', () => {
      document.querySelectorAll('.product-thumbs .thumb').forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
      if (mainImg) mainImg.src = thumb.src;
    });
  });

  const qtyInput = document.getElementById('qtyInput');
  const qtyMinus = document.getElementById('qtyMinus');
  const qtyPlus = document.getElementById('qtyPlus');

  if (qtyMinus && qtyInput) {
    qtyMinus.addEventListener('click', () => {
      qtyInput.value = Math.max(1, parseInt(qtyInput.value) - 1);
    });
  }
  if (qtyPlus && qtyInput) {
    qtyPlus.addEventListener('click', () => {
      qtyInput.value = parseInt(qtyInput.value) + 1;
    });
  }

  const toast = document.getElementById('cartToast');
  const toastTitle = document.getElementById('cartToastTitle');
  const toastImg = document.getElementById('cartToastImg');
  const addToCartBtn = document.getElementById('addToCartBtn');

  if (addToCartBtn) {
    addToCartBtn.addEventListener('click', () => {
      const qty = qtyInput ? (parseInt(qtyInput.value) || 1) : 1;

      const cart = getCart();
      const existing = cart.find(item => item.id === id);

      if (existing) {
        existing.qty += qty;
      } else {
        cart.push({
          id,
          title: product.fullTitle,
          price: product.price,
          qty,
          image: product.image
        });
      }

      saveCart(cart);

      if (toastTitle) toastTitle.textContent = product.fullTitle;
      if (toastImg) toastImg.src = product.image;
      if (toast) toast.classList.add('open');
    });
  }

  const toastClose = document.getElementById('cartToastClose');
  if (toastClose && toast) {
    toastClose.addEventListener('click', () => toast.classList.remove('open'));
  }
})();



// CHECKOUT PAGE 
(function () {
  const checkoutPage = document.querySelector('.checkout-page');
  if (!checkoutPage) return;

  const cartItemsEl = document.getElementById('cartItems');
  const totalEl = document.getElementById('totalPrice');

  let cart = getCart();

  function renderCart() {
    if (!cart || cart.length === 0) {
      if (cartItemsEl) {
        cartItemsEl.innerHTML = '<p class="cart-empty">Your cart is empty. <a href="store.html" style="color:#fff">Go to store</a></p>';
      }
      if (totalEl) totalEl.textContent = '$0.00';
      return;
    }

    let total = 0;

    if (cartItemsEl) {
      cartItemsEl.innerHTML = cart.map(item => {
        const line = item.price * item.qty;
        total += line;
        return `
          <div class="cart-item">
            <img class="cart-item-img" src="${item.image}" alt="">
            <div class="cart-item-info">
              <div>${item.title}</div>
              <div class="cart-item-qty">Qty: ${item.qty}</div>
            </div>
            <div class="cart-item-price">$${line.toFixed(2)}</div>
          </div>
        `;
      }).join('');
    }

    if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
  }

  renderCart();

  const form = document.getElementById('checkoutForm');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();

      const email = document.getElementById('coEmail');
      const name = document.getElementById('coName');
      const address = document.getElementById('coAddress');
      const country = document.getElementById('coCountry');
      const msg = document.getElementById('checkoutMsg');

      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      let ok = true;

      [email, name, address, country].forEach(el => el && el.classList.remove('invalid'));

      if (email && !emailRe.test(email.value.trim())) { email.classList.add('invalid'); ok = false; }
      if (name && name.value.trim().length < 2) { name.classList.add('invalid'); ok = false; }
      if (address && address.value.trim().length < 4) { address.classList.add('invalid'); ok = false; }
      if (country && !country.value) { country.classList.add('invalid'); ok = false; }

      if (ok) {
        const orderNo = 'TL-' + Date.now().toString().slice(-6);
        if (msg) {
          msg.className = 'checkout-msg success';
          msg.innerHTML = `Thank you! Your order <strong>${orderNo}</strong> has been confirmed.<br>We will contact you at ${email.value}.`;
        }
        localStorage.removeItem('cart');
        cart = [];
        renderCart();
        updateCartBadge();
      } else if (msg) {
        msg.className = 'checkout-msg error';
        msg.textContent = 'Please fix the highlighted fields.';
      }
    });
  }
})();



// CONTACT FORM 
(function () {
  const contactForm = document.getElementById('contactForm');
  if (!contactForm) return;

  contactForm.addEventListener('submit', e => {
    e.preventDefault();

    const name = document.getElementById('cName');
    const email = document.getElementById('cEmail');
    const message = document.getElementById('cMsg');
    const msg = document.getElementById('contactMsg');

    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let ok = true;

    [name, email, message].forEach(el => el && el.classList.remove('invalid'));

    if (!name.value.trim() || name.value.trim().length < 2) {
      name.classList.add('invalid'); ok = false;
    }
    if (!emailRe.test(email.value.trim())) {
      email.classList.add('invalid'); ok = false;
    }
    if (message.value.trim().length < 10) {
      message.classList.add('invalid'); ok = false;
    }

    if (ok) {
      msg.className = 'contact-msg success';
      msg.textContent = 'Thank you! Your message has been sent.';
      contactForm.reset();
    } else {
      msg.className = 'contact-msg error';
      msg.textContent = 'Please fix the highlighted fields.';
    }
  });
})();