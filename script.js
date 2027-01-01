/* ==========================================================================
   Brew & Bean — Interactive Café Scripts
   Menu filtering, detail modal, gallery lightbox, navigation & contact form
   ========================================================================== */

(() => {
  "use strict";

  // ==========================================================================
  // Web3Forms Contact Form Configuration
  // Request a free Access Key for hello@brewandbean.in at https://web3forms.com/#start
  // and paste it below to activate live email delivery.
  // ==========================================================================
  const CONTACT_EMAIL = "hello@brewandbean.in";
  const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
  const WEB3FORMS_ACCESS_KEY = "3c07f89c-2845-4fe3-a933-c4173ef740a5";

  const MENU_ITEMS = [
    // Coffee
    {
      id: "honey-oat-latte",
      name: "Honey Oat Latte",
      category: "coffee",
      categoryLabel: "Coffee",
      price: 5.5,
      image: "images/menu-honey-oat-latte.jpg",
      shortDesc: "House espresso steamed with creamy oat milk, local wildflower honey, and a hint of cinnamon.",
      fullDesc:
        "Our signature morning cup pairs a rich double shot of medium-roast house espresso with velvety barista oat milk, lightly sweetened with raw local wildflower honey and dusted with Ceylon cinnamon.",
      tags: ["Vegetarian", "Dairy-Free"],
      notes: "Toasted almond, floral honey, warm spice",
      allergens: "Oats (gluten-friendly oat milk available)",
      serving: "12 oz hot or iced"
    },
    {
      id: "velvet-cappuccino",
      name: "Velvet Cappuccino",
      category: "coffee",
      categoryLabel: "Coffee",
      price: 4.75,
      image: "images/menu-cappuccino.jpg",
      shortDesc: "Balanced double espresso crowned with thick, glossy microfoam and a light cocoa dusting.",
      fullDesc:
        "A timeless classic brewed with our signature nutty-sweet espresso blend, finished with precisely textured whole-milk microfoam for a silky mouthfeel from the first sip to the last.",
      tags: ["Vegetarian"],
      notes: "Dark cocoa, roasted hazelnut, caramelized sugar",
      allergens: "Milk (plant milk alternatives available)",
      serving: "8 oz hot"
    },

    // Tea
    {
      id: "ceremonial-matcha",
      name: "Ceremonial Matcha Latte",
      category: "tea",
      categoryLabel: "Tea",
      price: 5.75,
      image: "images/menu-matcha-latte.jpg",
      shortDesc: "Stone-ground Uji matcha whisked smooth with steamed milk and a whisper of organic cane syrup.",
      fullDesc:
        "We hand-whisk first-harvest ceremonial green tea from Uji, Kyoto to order using a traditional bamboo whisk, giving every cup a bright emerald color, natural sweetness, and calm, steady energy.",
      tags: ["Vegetarian", "GF"],
      notes: "Sweet cream, subtle umami, fresh green leaf",
      allergens: "Milk (oat & almond milk available)",
      serving: "12 oz hot or iced"
    },
    {
      id: "spiced-masala-chai",
      name: "Spiced Masala Chai",
      category: "tea",
      categoryLabel: "Tea",
      price: 4.95,
      image: "images/menu-masala-chai.jpg",
      shortDesc: "Assam black tea simmered with cardamom, fresh ginger, cinnamon bark, cloves, and steamed milk.",
      fullDesc:
        "No syrups or powders—our chai concentrate is brewed in-house every morning by gently simmering bold Assam leaves with crushed green cardamom, star anise, black peppercorn, and grated ginger root.",
      tags: ["Vegetarian", "GF"],
      notes: "Bright ginger, sweet cardamom, cozy cinnamon",
      allergens: "Milk (plant milk alternatives available)",
      serving: "12 oz hot or iced"
    },
    {
      id: "earl-grey-lavender",
      name: "Earl Grey Lavender Tea",
      category: "tea",
      categoryLabel: "Tea",
      price: 4.25,
      image: "images/menu-earl-grey.jpg",
      shortDesc: "Aromatic bergamot black tea steeped with culinary French lavender blossoms in a warm teapot.",
      fullDesc:
        "Fragrant loose-leaf Ceylon black tea infused with cold-pressed Italian bergamot oil and delicate lavender buds. Bright, floral, and deeply soothing for an unhurried afternoon.",
      tags: ["Vegan", "GF"],
      notes: "Citrus bergamot, soft lavender, crisp black tea",
      allergens: "None",
      serving: "14 oz teapot"
    },

    // Pastries
    {
      id: "butter-croissant",
      name: "Flaky Butter Croissant",
      category: "pastries",
      categoryLabel: "Pastries",
      price: 4.25,
      image: "images/menu-butter-croissant.jpg",
      shortDesc: "Hand-laminated pastry folded with cultured butter and baked every morning until golden crisp.",
      fullDesc:
        "Three days in the making: our slow-fermented dough is laminated with grass-fed cultured butter and baked fresh at 5 AM for shatteringly crisp, honeycomb layers that melt in your mouth.",
      tags: ["Vegetarian"],
      notes: "Toasted cultured butter, delicate flaky crust",
      allergens: "Wheat, Milk, Eggs",
      serving: "1 freshly baked pastry"
    },
    {
      id: "blueberry-muffin",
      name: "Lemon Blueberry Muffin",
      category: "pastries",
      categoryLabel: "Pastries",
      price: 3.95,
      image: "images/menu-blueberry-muffin.jpg",
      shortDesc: "Tender buttermilk muffin bursting with wild blueberries, fresh lemon zest, and raw sugar crust.",
      fullDesc:
        "Baked tall with a sparkling coarse sugar dome, this moist buttermilk muffin balances bright grated Meyer lemon zest with pockets of sweet wild blueberries in every bite.",
      tags: ["Vegetarian"],
      notes: "Bright citrus, juicy wild berry, crisp sugar top",
      allergens: "Wheat, Milk, Eggs",
      serving: "1 bakery muffin"
    },

    // Sandwiches
    {
      id: "caprese-panini",
      name: "Pesto Caprese Panini",
      category: "sandwiches",
      categoryLabel: "Sandwiches",
      price: 9.95,
      image: "images/menu-caprese-panini.jpg",
      shortDesc: "Fresh mozzarella, heirloom tomatoes, basil pesto, and balsamic glaze pressed on warm ciabatta.",
      fullDesc:
        "Locally baked ciabatta spread with house-blended sweet basil pesto, layered with creamy mozzarella, thick slices of ripe heirloom tomato, and finished with aged balsamic reduction before grilling crisp.",
      tags: ["Vegetarian"],
      notes: "Fresh basil, melty mozzarella, sweet balsamic",
      allergens: "Wheat, Milk, Pine nuts",
      serving: "Pressed whole sandwich"
    },
    {
      id: "turkey-avocado-club",
      name: "Smoked Turkey & Avocado",
      category: "sandwiches",
      categoryLabel: "Sandwiches",
      price: 11.5,
      image: "images/menu-turkey-club.jpg",
      shortDesc: "Herb-roasted turkey, smashed avocado, crisp greens, provolone, and garlic aioli on sourdough.",
      fullDesc:
        "Stacked generously on thickly sliced toasted country sourdough with herb-roasted smoked turkey breast, creamy lemon-salted avocado, aged provolone, crisp baby arugula, and house roasted-garlic aioli.",
      tags: ["Chef's Pick"],
      notes: "Savory herb turkey, cool avocado, tangy sourdough",
      allergens: "Wheat, Milk, Eggs",
      serving: "Whole toasted sandwich"
    },
    {
      id: "mushroom-gruyere-melt",
      name: "Wild Mushroom & Gruyère Melt",
      category: "sandwiches",
      categoryLabel: "Sandwiches",
      price: 10.5,
      image: "images/menu-mushroom-melt.jpg",
      shortDesc: "Thyme-sautéed cremini mushrooms, caramelized shallots, and melted Gruyère on rustic bread.",
      fullDesc:
        "Comfort in every bite: golden-seared cremini and shiitake mushrooms tossed with fresh lemon thyme and sweet caramelized shallots, folded between nutty melted Gruyère and griddled artisan sourdough.",
      tags: ["Vegetarian"],
      notes: "Earthy mushroom, sweet shallot, rich nutty cheese",
      allergens: "Wheat, Milk",
      serving: "Grilled whole sandwich"
    }
  ];

  const GALLERY_ITEMS = [
    {
      src: "images/about-interior.jpg",
      alt: "Sunlit interior of Brew & Bean café with light oak tables, plants, and morning window light",
      caption: "Our sunlit morning seating room on Alkapuri Main Road"
    },
    {
      src: "images/about-roasting.jpg",
      alt: "Barista pouring silky latte art microfoam into a stoneware cup beside roasted beans",
      caption: "Hand-poured espresso crafted to order"
    },
    {
      src: "images/hero-cafe.jpg",
      alt: "Warm sunlit espresso bar counter at Brew & Bean café in the morning",
      caption: "Warm mornings behind our Alkapuri espresso bar"
    }
  ];

  // Cached DOM references
  const header = document.getElementById("site-header");
  const navToggle = document.getElementById("nav-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const desktopNavLinks = document.querySelectorAll(".nav-link");
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");
  const sections = document.querySelectorAll("main section[id]");

  const menuGrid = document.getElementById("menu-grid");
  const menuStatus = document.getElementById("menu-status");
  const filterBtns = document.querySelectorAll(".filter-btn");

  const productModal = document.getElementById("product-modal");
  const modalBody = document.getElementById("modal-body");
  const modalClose = document.getElementById("modal-close");

  const lightboxModal = document.getElementById("lightbox-modal");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");
  const galleryTriggers = document.querySelectorAll(".gallery-trigger");

  const contactForm = document.getElementById("contact-form");
  const web3formsKeyInput = document.getElementById("web3forms-key");
  const botcheckInput = document.getElementById("botcheck");
  const formAlert = document.getElementById("form-alert");
  const submitBtn = document.getElementById("submit-btn");
  const submitBtnLabel = submitBtn ? submitBtn.querySelector(".btn-label") : null;
  const nameInput = document.getElementById("contact-name");
  const emailInput = document.getElementById("contact-email");
  const messageInput = document.getElementById("contact-message");
  const nameError = document.getElementById("name-error");
  const emailError = document.getElementById("email-error");
  const messageError = document.getElementById("message-error");
  const formSuccess = document.getElementById("form-success");
  const successText = document.getElementById("success-text");
  const sendAnotherBtn = document.getElementById("send-another-btn");
  const copyBtns = document.querySelectorAll(".copy-btn");
  const backToTopBtn = document.getElementById("back-to-top");
  const toastEl = document.getElementById("toast");

  let currentCategory = "all";
  let currentGalleryIndex = 0;
  let lastFocusedEl = null;
  let toastTimer = null;
  let hasAttemptedSubmit = false;

  // Helpers
  const formatPrice = (price) => `$${price.toFixed(2)}`;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  }

  // Update header background on scroll
  function updateHeaderState() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 36);
  }

  // Mobile Menu controls
  function setMobileMenuOpen(isOpen) {
    if (!navToggle || !mobileMenu || !header) return;
    navToggle.setAttribute("aria-expanded", String(isOpen));
    mobileMenu.hidden = !isOpen;
    header.classList.toggle("menu-open", isOpen);
  }

  if (navToggle) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      setMobileMenuOpen(!expanded);
    });
  }

  mobileNavLinks.forEach((link) => {
    link.addEventListener("click", () => setMobileMenuOpen(false));
  });

  const mobileMenuCta = document.querySelector(".mobile-menu-cta");
  if (mobileMenuCta) {
    mobileMenuCta.addEventListener("click", () => setMobileMenuOpen(false));
  }

  // Close mobile menu when clicking outside header
  document.addEventListener("click", (event) => {
    if (!header || !navToggle) return;
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    if (isOpen && !header.contains(event.target)) {
      setMobileMenuOpen(false);
    }
  });

  // Close mobile menu if resized to desktop
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 768) {
      setMobileMenuOpen(false);
    }
  });

  // Active navigation link tracking via scroll
  function updateActiveNav() {
    const scrollPos = window.scrollY + 140;
    let activeId = "home";

    sections.forEach((section) => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      if (scrollPos >= top && scrollPos < bottom) {
        activeId = section.id;
      }
    });

    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
    if (atBottom) {
      activeId = "contact";
    }

    const syncLinks = (links) => {
      links.forEach((link) => {
        const matches = link.getAttribute("href") === `#${activeId}`;
        link.classList.toggle("is-active", matches);
      });
    };

    syncLinks(desktopNavLinks);
    syncLinks(mobileNavLinks);
  }

  window.addEventListener(
    "scroll",
    () => {
      updateHeaderState();
      updateActiveNav();
    },
    { passive: true }
  );

  // Update category count badges
  function updateCategoryCounts() {
    const counts = { all: MENU_ITEMS.length };
    MENU_ITEMS.forEach((item) => {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    document.querySelectorAll("[data-count]").forEach((badge) => {
      const key = badge.getAttribute("data-count");
      badge.textContent = String(counts[key] ?? 0);
    });
  }

  // Render Menu Cards
  function renderMenu(category) {
    if (!menuGrid) return;
    currentCategory = category;

    const filtered =
      category === "all"
        ? MENU_ITEMS
        : MENU_ITEMS.filter((item) => item.category === category);

    menuGrid.innerHTML = "";

    const fragment = document.createDocumentFragment();
    filtered.forEach((item, index) => {
      const article = document.createElement("article");
      article.className = "menu-card";
      article.style.animationDelay = `${Math.min(index * 22, 130)}ms`;

      const tagsHtml = item.tags
        .map((tag) => `<span class="dietary-tag">${tag}</span>`)
        .join("");

      article.innerHTML = `
        <div class="card-media">
          <img src="${item.image}" alt="${item.name}" loading="lazy">
          <span class="card-category-badge">${item.categoryLabel}</span>
        </div>
        <div class="card-body">
          <div class="card-top">
            <h3 class="card-title">${item.name}</h3>
            <span class="card-price">${formatPrice(item.price)}</span>
          </div>
          <p class="card-desc">${item.shortDesc}</p>
          <div class="card-footer">
            <div class="dietary-tags">${tagsHtml}</div>
            <button type="button" class="card-detail-btn" data-item-id="${item.id}" aria-label="View details for ${item.name}">
              Details →
            </button>
          </div>
        </div>
      `;

      // Make clicking the card image or title also open the detail modal
      const mediaEl = article.querySelector(".card-media");
      const titleEl = article.querySelector(".card-title");
      const detailBtn = article.querySelector(".card-detail-btn");

      [mediaEl, titleEl].forEach((el) => {
        el.style.cursor = "pointer";
        el.addEventListener("click", () => openProductModal(item, detailBtn));
      });
      detailBtn.addEventListener("click", () => openProductModal(item, detailBtn));

      fragment.appendChild(article);
    });

    menuGrid.appendChild(fragment);

    if (menuStatus) {
      const labelMap = {
        all: "items",
        coffee: "coffee drinks",
        tea: "tea drinks",
        pastries: "pastries",
        sandwiches: "sandwiches"
      };
      menuStatus.textContent = `Showing ${filtered.length} ${labelMap[category] || "items"}`;
    }
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const category = btn.dataset.category || "all";
      if (category === currentCategory) return;

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      renderMenu(category);
    });
  });

  // Product Detail Modal
  function openProductModal(item, triggerEl) {
    if (!productModal || !modalBody) return;
    lastFocusedEl = triggerEl || document.activeElement;

    const tagsHtml = item.tags
      .map((tag) => `<span class="dietary-tag">${tag}</span>`)
      .join("");

    modalBody.innerHTML = `
      <div class="modal-grid">
        <div class="modal-media">
          <img src="${item.image}" alt="${item.name}">
        </div>
        <div class="modal-content">
          <span class="modal-category">${item.categoryLabel}</span>
          <div class="modal-header-row">
            <h3 class="modal-title" id="modal-title">${item.name}</h3>
            <span class="modal-price">${formatPrice(item.price)}</span>
          </div>
          <div class="dietary-tags">${tagsHtml}</div>
          <p class="modal-desc">${item.fullDesc}</p>
          <div class="modal-meta">
            <div class="modal-meta-row">
              <strong>Tasting notes:</strong> <span>${item.notes}</span>
            </div>
            <div class="modal-meta-row">
              <strong>Serving size:</strong> <span>${item.serving}</span>
            </div>
            <div class="modal-meta-row">
              <strong>Allergens:</strong> <span>${item.allergens}</span>
            </div>
          </div>
          <div class="modal-actions">
            <button type="button" class="btn btn-accent" id="modal-inquire-btn">Ask About This Item</button>
            <button type="button" class="btn btn-outline" id="modal-done-btn">Close</button>
          </div>
        </div>
      </div>
    `;

    productModal.hidden = false;
    document.body.classList.add("modal-open");
    modalClose.focus();

    const inquireBtn = document.getElementById("modal-inquire-btn");
    const doneBtn = document.getElementById("modal-done-btn");

    doneBtn.addEventListener("click", closeProductModal);
    inquireBtn.addEventListener("click", () => {
      closeProductModal();
      // Reset confirmation view if user already submitted earlier
      if (contactForm && formSuccess) {
        formSuccess.hidden = true;
        contactForm.hidden = false;
      }
      if (messageInput) {
        messageInput.value = `Hi Brew & Bean! I'd love to ask about the ${item.name} (${formatPrice(item.price)}). `;
        clearFieldError(messageInput, messageError);
      }
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
      }
      window.setTimeout(() => {
        if (nameInput && !nameInput.value.trim()) {
          nameInput.focus();
        } else if (messageInput) {
          messageInput.focus();
          messageInput.setSelectionRange(
            messageInput.value.length,
            messageInput.value.length
          );
        }
      }, 450);
    });
  }

  function closeProductModal() {
    if (!productModal) return;
    productModal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  if (modalClose) {
    modalClose.addEventListener("click", closeProductModal);
  }
  if (productModal) {
    productModal.addEventListener("click", (event) => {
      if (event.target === productModal) closeProductModal();
    });
  }

  // Gallery Lightbox
  function showLightboxImage(index) {
    const count = GALLERY_ITEMS.length;
    currentGalleryIndex = ((index % count) + count) % count;
    const photo = GALLERY_ITEMS[currentGalleryIndex];
    if (lightboxImg && lightboxCaption) {
      lightboxImg.src = photo.src;
      lightboxImg.alt = photo.alt;
      lightboxCaption.textContent = `${photo.caption} (${currentGalleryIndex + 1} / ${count})`;
    }
  }

  function openLightbox(index, triggerEl) {
    if (!lightboxModal) return;
    lastFocusedEl = triggerEl || document.activeElement;
    showLightboxImage(index);
    lightboxModal.hidden = false;
    document.body.classList.add("modal-open");
    lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  galleryTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const idx = Number.parseInt(trigger.dataset.galleryIndex || "0", 10);
      openLightbox(idx, trigger);
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }
  if (lightboxPrev) {
    lightboxPrev.addEventListener("click", () => showLightboxImage(currentGalleryIndex - 1));
  }
  if (lightboxNext) {
    lightboxNext.addEventListener("click", () => showLightboxImage(currentGalleryIndex + 1));
  }
  if (lightboxModal) {
    lightboxModal.addEventListener("click", (event) => {
      if (event.target === lightboxModal) closeLightbox();
    });
  }

  // Global keyboard shortcuts (Escape + Lightbox arrows)
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (productModal && !productModal.hidden) {
        closeProductModal();
      } else if (lightboxModal && !lightboxModal.hidden) {
        closeLightbox();
      } else if (navToggle && navToggle.getAttribute("aria-expanded") === "true") {
        setMobileMenuOpen(false);
        navToggle.focus();
      }
    } else if (lightboxModal && !lightboxModal.hidden) {
      if (event.key === "ArrowLeft") {
        showLightboxImage(currentGalleryIndex - 1);
      } else if (event.key === "ArrowRight") {
        showLightboxImage(currentGalleryIndex + 1);
      }
    }
  });

  // Copy buttons in Contact section
  copyBtns.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy || "";
      const label = btn.dataset.label || "Details";
      try {
        await navigator.clipboard.writeText(value);
        showToast(`${label} copied to clipboard`);
      } catch {
        // Fallback when clipboard API is unavailable (e.g., file:// context)
        const temp = document.createElement("textarea");
        temp.value = value;
        temp.setAttribute("readonly", "");
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        try {
          document.execCommand("copy");
          showToast(`${label} copied to clipboard`);
        } catch {
          showToast(`Copy: ${value}`);
        }
        document.body.removeChild(temp);
      }
    });
  });

  // Contact Form Validation & Submission
  function setFieldError(input, errorEl, message) {
    if (!input || !errorEl) return;
    input.classList.add("is-invalid");
    input.setAttribute("aria-invalid", "true");
    errorEl.textContent = message;
  }

  function clearFieldError(input, errorEl) {
    if (!input || !errorEl) return;
    input.classList.remove("is-invalid");
    input.removeAttribute("aria-invalid");
    errorEl.textContent = "";
  }

  function validateName() {
    const val = nameInput.value.trim();
    if (!val) {
      setFieldError(nameInput, nameError, "Please enter your name.");
      return false;
    }
    if (val.length < 2) {
      setFieldError(nameInput, nameError, "Name must be at least 2 characters.");
      return false;
    }
    clearFieldError(nameInput, nameError);
    return true;
  }

  function validateEmail() {
    const val = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!val) {
      setFieldError(emailInput, emailError, "Please enter your email address.");
      return false;
    }
    if (!emailPattern.test(val)) {
      setFieldError(emailInput, emailError, "Please enter a valid email address.");
      return false;
    }
    clearFieldError(emailInput, emailError);
    return true;
  }

  function validateMessage() {
    const val = messageInput.value.trim();
    if (!val) {
      setFieldError(messageInput, messageError, "Please write a short message.");
      return false;
    }
    if (val.length < 10) {
      setFieldError(messageInput, messageError, "Please include at least 10 characters.");
      return false;
    }
    clearFieldError(messageInput, messageError);
    return true;
  }

  function showFormAlert(message, includeMailto = true) {
    if (!formAlert) return;
    formAlert.textContent = "";
    formAlert.append(document.createTextNode(message));
    if (includeMailto) {
      formAlert.append(document.createTextNode(" You can also email us directly at "));
      const link = document.createElement("a");
      link.href = `mailto:${CONTACT_EMAIL}`;
      link.textContent = CONTACT_EMAIL;
      formAlert.append(link);
      formAlert.append(document.createTextNode("."));
    }
    formAlert.hidden = false;
  }

  function hideFormAlert() {
    if (!formAlert) return;
    formAlert.hidden = true;
    formAlert.textContent = "";
  }

  function isAccessKeyConfigured() {
    const key = WEB3FORMS_ACCESS_KEY.trim();
    return key.length > 0 && key !== "YOUR_WEB3FORMS_ACCESS_KEY";
  }

  if (web3formsKeyInput && isAccessKeyConfigured()) {
    web3formsKeyInput.value = WEB3FORMS_ACCESS_KEY.trim();
  }

  if (contactForm) {
    nameInput.addEventListener("blur", () => {
      if (hasAttemptedSubmit || nameInput.value.trim().length > 0) validateName();
    });
    emailInput.addEventListener("blur", () => {
      if (hasAttemptedSubmit || emailInput.value.trim().length > 0) validateEmail();
    });
    messageInput.addEventListener("blur", () => {
      if (hasAttemptedSubmit || messageInput.value.trim().length > 0) validateMessage();
    });

    nameInput.addEventListener("input", () => {
      if (nameInput.classList.contains("is-invalid")) validateName();
      if (formAlert && !formAlert.hidden) hideFormAlert();
    });
    emailInput.addEventListener("input", () => {
      if (emailInput.classList.contains("is-invalid")) validateEmail();
      if (formAlert && !formAlert.hidden) hideFormAlert();
    });
    messageInput.addEventListener("input", () => {
      if (messageInput.classList.contains("is-invalid")) validateMessage();
      if (formAlert && !formAlert.hidden) hideFormAlert();
    });

    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      hasAttemptedSubmit = true;
      hideFormAlert();

      // Silently ignore spam bots that fill the hidden honeypot checkbox
      if (botcheckInput && botcheckInput.checked) {
        return;
      }

      const validName = validateName();
      const validEmail = validateEmail();
      const validMessage = validateMessage();

      if (!validName || !validEmail || !validMessage) {
        const firstInvalid = contactForm.querySelector(".is-invalid");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      if (!isAccessKeyConfigured()) {
        showFormAlert(
          "Online form delivery is not yet active (missing Web3Forms Access Key in script.js)."
        );
        showToast("Form not connected yet — add your Web3Forms key");
        return;
      }

      const senderName = nameInput.value.trim();
      const senderEmail = emailInput.value.trim();
      const senderMessage = messageInput.value.trim();

      if (submitBtn) submitBtn.disabled = true;
      if (submitBtnLabel) submitBtnLabel.textContent = "Sending...";

      try {
        const response = await fetch(WEB3FORMS_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY.trim(),
            subject: "New Enquiry — Brew & Bean Café",
            from_name: "Brew & Bean Website",
            name: senderName,
            email: senderEmail,
            replyto: senderEmail,
            message: senderMessage,
            botcheck: ""
          })
        });

        let data = {};
        try {
          data = await response.json();
        } catch {
          data = {};
        }

        if (response.ok && data.success) {
          contactForm.hidden = true;
          formSuccess.hidden = false;
          successText.textContent = `Thanks, ${senderName}! Your message was sent to ${CONTACT_EMAIL}. We'll reply to ${senderEmail} within one business day.`;
          showToast("Message sent to Brew & Bean");
        } else {
          const reason = data.message || "We could not send your message right now.";
          showFormAlert(reason);
          showToast("Message failed to send");
        }
      } catch {
        showFormAlert("Network error — we could not send your message right now.");
        showToast("Network error while sending");
      } finally {
        if (submitBtn) submitBtn.disabled = false;
        if (submitBtnLabel) submitBtnLabel.textContent = "Send Message";
      }
    });
  }

  if (sendAnotherBtn) {
    sendAnotherBtn.addEventListener("click", () => {
      hasAttemptedSubmit = false;
      hideFormAlert();
      contactForm.reset();
      clearFieldError(nameInput, nameError);
      clearFieldError(emailInput, emailError);
      clearFieldError(messageInput, messageError);
      formSuccess.hidden = true;
      contactForm.hidden = false;
      nameInput.focus();
    });
  }

  // Back to Top
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Initialize
  updateCategoryCounts();
  renderMenu("all");
  updateHeaderState();
  updateActiveNav();
})();
