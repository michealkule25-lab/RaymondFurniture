/**
 * FORME — Premium Furniture JavaScript
 */

(() => {
  'use strict';

  const state = {
    cart: [],
    currentFilter: 'All',
    searchQuery: '',
    isCartOpen: false,
    isSearchOpen: false,
    quickViewProduct: null,
  };

  const elements = {
    header: document.querySelector('.site-header'),
    menuToggle: document.querySelector('.menu-toggle'),
    desktopNav: document.querySelector('.desktop-nav'),
    searchToggle: document.querySelector('.search-toggle'),
    cartTrigger: document.querySelector('.cart-trigger'),
    searchInput: document.querySelector('#product-search'),
    cartDrawer: document.querySelector('#cart-drawer'),
    drawerBackdrop: document.querySelector('#drawer-backdrop'),
    drawerClose: document.querySelector('.drawer-close'),
    cartItems: document.querySelector('#cart-items'),
    cartEmpty: document.querySelector('#cart-empty'),
    drawerFooter: document.querySelector('#drawer-footer'),
    cartSubtotal: document.querySelector('#cart-subtotal'),
    drawerCount: document.querySelector('#drawer-count'),
    cartCount: document.querySelector('.cart-count'),
    checkoutButton: document.querySelector('.checkout-button'),
    checkoutFeedback: document.querySelector('#checkout-feedback'),
    continueShopping: document.querySelector('.continue-shopping'),
    productGrid: document.querySelector('#product-grid'),
    filterButtons: document.querySelectorAll('.filter-button'),
    resultCount: document.querySelector('#result-count'),
    emptyState: document.querySelector('#empty-state'),
    quickViewDialog: document.querySelector('#quick-view-dialog'),
    quickViewClose: document.querySelector('#quick-view-dialog .dialog-close'),
    quickViewImage: document.querySelector('#quick-view-image'),
    quickViewTitle: document.querySelector('#quick-view-title'),
    quickViewDescription: document.querySelector('#quick-view-description'),
    quickViewPrice: document.querySelector('#quick-view-price'),
    quickViewAdd: document.querySelector('#quick-view-add'),
    newsletterForm: document.querySelector('#newsletter-form'),
    newsletterFeedback: document.querySelector('#newsletter-feedback'),
  };

  const productData = {
    'Sven tufted velvet sectional': { description: 'The Sven sectional invites you to sink deep and stay awhile. Upholstered in plush Pacific velvet with a rich, tactile hand, its generous proportions bring quiet grandeur to any living room.', images: ['images/Sven-100-Tufted-Velvet-Left-Sectional-Plush-Pacific-Brown.webp'], variants: 'Plush Pacific · Left-facing' },
    'Rue nook modular sectional': { description: 'Designed for the art of slowing down. The Rue Nook wraps around you with generous corners and deep seats in performance linen that handles life beautifully.', images: ['images/Rue-Nook-Modular-Sectional-Off-White-large-image-.webp'], variants: 'Performance linen · Chalk' },
    'Quinn sectional oatmeal': { description: 'Warm, textured, and inviting. The Quinn sectional features woven oatmeal upholstery that catches the light beautifully.', images: ['images/Quinn-Sectional-Oatmeal-large-imag.webp'], variants: 'Textured weave · Oatmeal' },
    'Lotus deep chair and a half': { description: 'A singular seat for singular moments. The Lotus chair and a half offers an extra-deep seat and plush cushioning for enduring comfort.', images: ['images/Lotus-Deep-Chair-and-a-Half-large-image.webp'], variants: 'Deep-seat comfort · Natural' },
    'Link accent table': { description: 'Sculptural yet functional, the Link accent table celebrates the honesty of solid oak and graceful joinery.', images: ['images/Link-Accent-Table.webp'], variants: 'Solid wood · Natural oak' },
    'Lamu cabinet': { description: 'Inspired by coastal architecture, the Lamu cabinet brings hand-finished warmth to storage with carved walnut doors and adjustable shelves.', images: ['images/Lamu-Cabine.webp'], variants: 'Hand-finished · Warm walnut' },
    'Fraser modular sectional': { description: 'The Fraser modular system adapts to your life. Three pieces can be arranged and rearranged in clean, slipper-white performance fabric.', images: ['images/Fraser-3-Piece-Modular-Sectional-With-Slipper-White-large-image-.webp'], variants: 'Three-piece · Slipper white' },
    'Delta oval outdoor dining table': { description: 'Gather under open skies around the Delta oval table, crafted from outdoor-ready teak with a generous shape for conversation.', images: ['images/Delta-Oval-Outdoor-Dining-Table-Natural-large-ima.webp'], variants: 'Outdoor-ready · Natural teak' },
    'Chill high gloss media console': { description: 'Clean lines meet high-gloss sophistication in the Chill media console, with ample concealed storage and a bright white finish.', images: ['images/Chill-60-White-High-Gloss-Media-Console-large-image.webp'], variants: 'Clean lines · High-gloss white' },
    'Butler brass accent table': { description: 'Small in footprint and large in presence, the Butler table pairs a slender brushed-brass frame with a sculptural silhouette.', images: ['images/Butler-Brass-Accent-Table-large-image.webp'], variants: 'Brushed brass · Sculptural' },
  };

  const formatPrice = (num) => `UGX ${Number(num).toLocaleString('en-UG')}`;
  const escapeHtml = (text) => {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  };
  const debounce = (fn, delay) => {
    let timeoutId;
    return (...args) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => fn(...args), delay);
    };
  };
  const throttle = (fn, limit) => {
    let inThrottle = false;
    return (...args) => {
      if (inThrottle) return;
      fn(...args);
      inThrottle = true;
      setTimeout(() => { inThrottle = false; }, limit);
    };
  };

  const showToast = (message) => {
    document.querySelector('.toast')?.remove();
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    toast.textContent = message;
    Object.assign(toast.style, {
      position: 'fixed',
      bottom: '24px',
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: '700',
      background: 'var(--color-ink)',
      color: 'var(--color-parchment)',
      padding: '12px 24px',
      borderRadius: '9999px',
      boxShadow: 'var(--shadow-4)',
    });
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  };

  const openCart = () => {
    state.isCartOpen = true;
    elements.cartDrawer.classList.add('is-open');
    elements.drawerBackdrop.hidden = false;
    requestAnimationFrame(() => elements.drawerBackdrop.classList.add('is-open'));
    elements.cartDrawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    renderCart();
    elements.drawerClose.focus();
    if (document.activeElement !== elements.drawerClose) {
      setTimeout(() => {
        if (state.isCartOpen) elements.drawerClose.focus();
      }, 400);
    }
  };

  const closeCart = () => {
    state.isCartOpen = false;
    elements.cartDrawer.classList.remove('is-open');
    elements.drawerBackdrop.classList.remove('is-open');
    elements.cartDrawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    setTimeout(() => { elements.drawerBackdrop.hidden = true; }, 200);
    elements.cartTrigger.focus();
  };

  const getCartCount = () => state.cart.reduce((sum, item) => sum + item.quantity, 0);
  const getSubtotal = () => state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const getProductPrice = (name) => {
    const card = document.querySelector(`.product-card[data-name="${CSS.escape(name)}"]`);
    return card ? Number(card.dataset.price) : 0;
  };
  const getProductImage = (name) => productData[name]?.images?.[0] || '';

  const updateCartUI = () => {
    const count = getCartCount();
    elements.cartCount.textContent = count;
    elements.drawerCount.textContent = `(${count})`;
    elements.cartSubtotal.textContent = formatPrice(getSubtotal());
    elements.drawerFooter.hidden = state.cart.length === 0;
    elements.cartEmpty.hidden = state.cart.length > 0;
    elements.cartItems.hidden = state.cart.length === 0;
  };

  const renderCart = () => {
    if (!elements.cartItems) return;
    elements.cartItems.innerHTML = state.cart.map(item => `
      <article class="cart-item" data-name="${escapeHtml(item.name)}" data-variant="${escapeHtml(item.variant)}">
        <img class="cart-item-image" src="${escapeHtml(item.image)}" alt="">
        <div class="cart-item-details">
          <h4 class="cart-item-name">${escapeHtml(item.name)}</h4>
          <p class="cart-item-variant">${escapeHtml(item.variant)}</p>
          <p class="cart-item-price">${formatPrice(item.price)}</p>
          <div class="cart-item-qty">
            <button class="qty-button" data-action="decrease" aria-label="Decrease quantity">−</button>
            <span class="qty-value">${item.quantity}</span>
            <button class="qty-button" data-action="increase" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <button class="cart-item-remove" aria-label="Remove ${escapeHtml(item.name)}" data-action="remove">×</button>
      </article>
    `).join('');

    elements.cartItems.querySelectorAll('.qty-button').forEach(button => {
      button.addEventListener('click', () => {
        const itemElement = button.closest('.cart-item');
        const item = state.cart.find(entry => entry.name === itemElement.dataset.name);
        if (!item) return;
        item.quantity += button.dataset.action === 'increase' ? 1 : -1;
        if (item.quantity <= 0) {
          state.cart = state.cart.filter(entry => entry !== item);
        }
        saveCart();
        updateCartUI();
        renderCart();
      });
    });

    elements.cartItems.querySelectorAll('[data-action="remove"]').forEach(button => {
      button.addEventListener('click', () => {
        const itemElement = button.closest('.cart-item');
        state.cart = state.cart.filter(entry => entry.name !== itemElement.dataset.name);
        saveCart();
        updateCartUI();
        renderCart();
      });
    });
  };

  const addToCart = (name, price) => {
    const variant = productData[name]?.variants || '';
    const existing = state.cart.find(item => item.name === name);
    if (existing) existing.quantity += 1;
    else state.cart.push({ name, price, variant, quantity: 1, image: getProductImage(name) });
    saveCart();
    updateCartUI();
    openCart();
    showToast(`${name} added to your bag`);
  };

  const saveCart = () => {
    try {
      localStorage.setItem('forme_cart', JSON.stringify(state.cart));
    } catch (error) {
      console.warn('Could not save storefront state.', error);
    }
  };

  const loadCart = () => {
    try {
      const savedCart = JSON.parse(localStorage.getItem('forme_cart') || '[]');
      if (Array.isArray(savedCart)) {
        state.cart = savedCart.flatMap(item => {
          if (!item || typeof item.name !== 'string' || !Object.hasOwn(productData, item.name)) return [];
          const quantity = Number(item.quantity);
          if (!Number.isInteger(quantity) || quantity < 1) return [];
          return [{
            name: item.name,
            price: getProductPrice(item.name),
            variant: productData[item.name].variants,
            quantity,
            image: getProductImage(item.name),
          }];
        });
      }
    } catch (error) {
      console.warn('Could not restore storefront state.', error);
    }
    updateCartUI();
  };

  const filterProducts = () => {
    let visibleCount = 0;
    elements.productGrid.querySelectorAll('.product-card').forEach(card => {
      const matchesFilter = state.currentFilter === 'All' || card.dataset.category === state.currentFilter;
      const matchesSearch = !state.searchQuery || card.dataset.name.toLowerCase().includes(state.searchQuery);
      card.hidden = !(matchesFilter && matchesSearch);
      if (!card.hidden) visibleCount += 1;
    });
    elements.resultCount.textContent = state.searchQuery
      ? `Found ${visibleCount} piece${visibleCount === 1 ? '' : 's'}`
      : `Showing ${visibleCount} piece${visibleCount === 1 ? '' : 's'}`;
    elements.emptyState.hidden = visibleCount !== 0;
  };

  const closeQuickView = () => {
    if (elements.quickViewDialog.open) elements.quickViewDialog.close();
    state.quickViewProduct = null;
    document.body.style.overflow = state.isCartOpen ? 'hidden' : '';
  };

  const openQuickView = (name) => {
    const data = productData[name];
    if (!data) return;
    state.quickViewProduct = name;
    elements.quickViewImage.src = data.images[0];
    elements.quickViewImage.alt = name;
    elements.quickViewTitle.textContent = name;
    elements.quickViewDescription.textContent = data.description;
    elements.quickViewPrice.textContent = formatPrice(getProductPrice(name));
    elements.quickViewDialog.showModal();
    document.body.style.overflow = 'hidden';
  };

  const init = () => {
    loadCart();

    const handleScroll = throttle(() => {
      elements.header.classList.toggle('scrolled', window.scrollY > 20);
    }, 50);
    window.addEventListener('scroll', handleScroll, { passive: true });

    elements.menuToggle?.addEventListener('click', () => {
      const open = elements.menuToggle.getAttribute('aria-expanded') !== 'true';
      elements.menuToggle.setAttribute('aria-expanded', String(open));
      elements.desktopNav.classList.toggle('is-open', open);
    });

    elements.searchToggle?.addEventListener('click', () => {
      document.querySelector('#collection')?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => elements.searchInput.focus(), 350);
    });

    elements.searchInput?.addEventListener('input', debounce(event => {
      state.searchQuery = event.target.value.toLowerCase().trim();
      filterProducts();
    }, 150));

    elements.cartTrigger?.addEventListener('click', openCart);
    elements.drawerClose?.addEventListener('click', closeCart);
    elements.drawerBackdrop?.addEventListener('click', closeCart);
    elements.continueShopping?.addEventListener('click', closeCart);
    elements.checkoutButton?.addEventListener('click', () => {
      elements.checkoutFeedback.textContent = 'Checkout is not connected yet. No order has been placed.';
    });

    elements.filterButtons.forEach(button => {
      button.addEventListener('click', () => {
        elements.filterButtons.forEach(entry => {
          entry.classList.remove('is-active');
          entry.setAttribute('aria-pressed', 'false');
        });
        button.classList.add('is-active');
        button.setAttribute('aria-pressed', 'true');
        state.currentFilter = button.dataset.filter;
        filterProducts();
      });
    });

    document.querySelectorAll('[data-nav-filter]').forEach(link => {
      link.addEventListener('click', () => {
        const button = [...elements.filterButtons].find(entry => entry.dataset.filter === link.dataset.navFilter);
        button?.click();
        elements.menuToggle?.setAttribute('aria-expanded', 'false');
        elements.desktopNav?.classList.remove('is-open');
      });
    });

    document.querySelectorAll('.add-to-bag-button').forEach(button => {
      button.addEventListener('click', event => {
        event.stopPropagation();
        const card = button.closest('.product-card');
        if (!card) return;
        addToCart(card.dataset.name, getProductPrice(card.dataset.name));
      });
    });

    document.querySelectorAll('[data-quick-view]').forEach(button => {
      button.addEventListener('click', event => {
        event.stopPropagation();
        const card = button.closest('.product-card');
        if (card) openQuickView(card.dataset.name);
      });
    });

    elements.quickViewClose?.addEventListener('click', closeQuickView);
    elements.quickViewDialog?.addEventListener('click', event => {
      if (event.target === elements.quickViewDialog) closeQuickView();
    });
    elements.quickViewAdd?.addEventListener('click', () => {
      if (!state.quickViewProduct) return;
      const name = state.quickViewProduct;
      closeQuickView();
      addToCart(name, getProductPrice(name));
    });

    elements.newsletterForm?.addEventListener('submit', event => {
      event.preventDefault();
      const input = elements.newsletterForm.querySelector('input[type="email"]');
      if (!input.checkValidity()) {
        elements.newsletterFeedback.textContent = 'Please enter a valid email address.';
        return;
      }
      elements.newsletterFeedback.textContent = 'Newsletter signup is not connected yet. Your email has not been submitted.';
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Tab' && state.isCartOpen) {
        const focusable = [...elements.cartDrawer.querySelectorAll('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])')]
          .filter(element => !element.hidden && element.getClientRects().length > 0);
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
        return;
      }
      if (event.key !== 'Escape') return;
      if (elements.quickViewDialog?.open) closeQuickView();
      if (state.isCartOpen) closeCart();
      elements.menuToggle?.setAttribute('aria-expanded', 'false');
      elements.desktopNav?.classList.remove('is-open');
    });

    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', event => {
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
          event.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    filterProducts();
    document.body.classList.add('js-ready');
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.Forme = { addToCart, openCart, closeCart, openQuickView };
})();
