// CAMBIA AQUÍ TU NÚMERO DE WHATSAPP (sin + ni espacios)
const MY_WHATSAPP_NUMBER = "34684608226";

// TUS 5 PROYECTOS CON VARIAS PANTALLAS CADA UNO
// Cuando subas tus carpetas a Netlify/Vercel, cambia demoUrl: "#" por su enlace real
const PORTFOLIO_PROJECTS = [
  {
    title: "Taller Botánico Brisa",
    type: "E-commerce ligero",
    tech: "Pedidos por WhatsApp",
    year: "2026",
    demoUrl: "https://https://gianellastudio.es/floristeria/",
    slides: [
      {
        label: "Portada",
        img: "./img-floristeria/inicio.png"
      },
      {
        label: "Catálogo y filtros",
        img: "./img-floristeria/productos.png"
      },
      {
        label: "Cesta en vivo",
        img: "./img-floristeria/carrito.png"
      },
      {
        label: "Eventos y suscripciones",
        img: "./img-floristeria/mas-eventos.png"
      },
      {
        label: "Preguntas frecuentes",
        img: "./img-floristeria/preguntas-frecuentes.png"
      },
      {
        label: "El Taller",
        img: "./img-floristeria/el-taller.png"
      }
    ]
  },
  {
    title: "Qboss Llanes (Rediseño)",
    type: "Landing page",
    tech: "Diseño y desarrollo",
    year: "2026",
    demoUrl: "https://https://gianellastudio.es/gimnasio/",
    slides: [
      {
        label: "Portada",
        img: "./img-gimnasio/inicio.png"
      },
      {
        label: "Horarios y acceso",
        img: "./img-gimnasio/horarios.png"
      },
      {
        label: "Musculación y nutrición",
        img: "./img-gimnasio/musculacion-nutricion.png"
      },
      {
        label: "Equipamiento (13)",
        img: "./img-gimnasio/equipamento.png"
      },
      {
        label: "Tarifas y bonos",
        img: "./img-gimnasio/precios.png"
      },
      {
        label: "Reservar / Contacto",
        img: "./img-gimnasio/contacto.png"
      }
    ]
  },
  {
    title: "El Fogón de Teresa",
    type: "Web multipágina",
    tech: "Carta y reservas",
    year: "2026",
    demoUrl: "https://https://gianellastudio.es/restaurante/",
    slides: [
      {
        label: "Portada",
        img: "./img-restaurante/inicio.png"
      },
      {
        label: "Carta interactiva",
        img: "./img-restaurante/carta.png"
      },
      {
        label: "La Casa y El Huerto",
        img: "./img-restaurante/origen.png"
      },
      {
        label: "Reservas WhatsApp",
        img: "./img-restaurante/reservas.png"
      }
    ]
  },
  {
    title: "Gelato & Calma",
    type: "Web multipágina",
    tech: "Diseño y desarrollo",
    year: "2026",
    demoUrl: "https://https://gianellastudio.es/heladeria/",
    slides: [
      {
        label: "Portada",
        img: "./img-heladeria/inicio.png"
      },
      {
        label: "Carta de sabores",
        img: "./img-heladeria/sabores.png"
      },
      {
        label: "El Obrador",
        img: "./img-heladeria/el-obrador.png"
      },
      {
        label: "Contacto y encargos",
        img: "./img-heladeria/contacto.png"
      }
    ]
  },
  {
    title: "Luna & Miga (Café Bruma)",
    type: "Landing page",
    tech: "Diseño y desarrollo",
    year: "2026",
    demoUrl: "https://https://gianellastudio.es/cafes",
    slides: [
      {
        label: "Portada",
        img: "./img-cafe/inicio.png"
      },
      {
        label: "Nuestra historia",
        img: "./img-cafe/nosotros.png"
      },
      {
        label: "Nuestro menú",
        img: "./img-cafe/menu.png"
      },
      {
        label: "El ritmo de la casa",
        img: "./img-cafe/la-tarde.png"
      },
      {
        label: "Galería",
        img: "./img-cafe/galeria.png"
      },
      {
        label: "Contacto",
        img: "./img-cafe/contacto.png"
      }
    ]
  }
];

// 1. Renderizado de las tarjetas con Carrusel Curvo 3D + Controles Móviles
const showcaseStack = document.getElementById("showcase-stack");

function padZero(num) {
  return String(num).padStart(2, "0");
}

function renderProjects() {
  if (!showcaseStack) return;

  PORTFOLIO_PROJECTS.forEach((proj, projIndex) => {
    const total = proj.slides.length;
    let activeIdx = 0;

    const card = document.createElement("article");
    card.className = "nexus-card";

    card.innerHTML = `
      <div class="nexus-card-head">
        <h3 class="nexus-title">${proj.title}</h3>

        <div class="nexus-meta">
          <div class="nexus-meta-row">
            <span class="meta-chip">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="4" width="18" height="16" rx="2"></rect>
                <line x1="3" y1="9" x2="21" y2="9"></line>
              </svg>
              ${proj.type}
            </span>
            <span class="meta-chip">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="16 18 22 12 16 6"></polyline>
                <polyline points="8 6 2 12 8 18"></polyline>
              </svg>
              ${proj.tech}
            </span>
          </div>
          <div class="nexus-meta-row">
            <span class="meta-chip">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="4" width="18" height="18" rx="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
              ${proj.year}
            </span>
          </div>
        </div>

        <a href="${proj.demoUrl}" target="_blank" rel="noopener noreferrer" class="demo-btn">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="2" y1="12" x2="22" y2="12"></line>
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
          </svg>
          Demostración
        </a>
      </div>

      <div class="curved-stage" data-stage="${projIndex}">
        ${proj.slides
          .map(
            (s, i) => `
          <div class="slide-screen" data-slide="${i}">
            <img src="${s.img}" alt="${proj.title} - ${s.label}" loading="lazy" />
          </div>
        `
          )
          .join("")}
      </div>

      <div class="nexus-controls">
        <button type="button" class="arrow-circle prev-btn" aria-label="Vista anterior">‹</button>

        <div class="caption-pill">
          <strong class="slide-label">${proj.slides[0].label}</strong>
          <span class="slide-counter">01 / ${padZero(total)}</span>
          <div class="mobile-dots">
            ${proj.slides
              .map(
                (_, i) =>
                  `<button type="button" class="dot-pip ${i === 0 ? "active" : ""}" data-dot="${i}" aria-label="Ir a pantalla ${i + 1}"></button>`
              )
              .join("")}
          </div>
        </div>

        <button type="button" class="arrow-circle next-btn" aria-label="Vista siguiente">›</button>
      </div>
    `;

    showcaseStack.appendChild(card);

    const screens = card.querySelectorAll(".slide-screen");
    const labelEl = card.querySelector(".slide-label");
    const counterEl = card.querySelector(".slide-counter");
    const dots = card.querySelectorAll(".dot-pip");
    const prevBtn = card.querySelector(".prev-btn");
    const nextBtn = card.querySelector(".next-btn");
    const stage = card.querySelector(".curved-stage");

    function updateCarousel(newIndex) {
      activeIdx = (newIndex + total) % total;

      screens.forEach((screen, idx) => {
        const diff = (idx - activeIdx + total) % total;

        if (diff === 0) {
          screen.setAttribute("data-pos", "center");
        } else if (diff === 1) {
          screen.setAttribute("data-pos", "right");
        } else if (diff === total - 1) {
          screen.setAttribute("data-pos", "left");
        } else if (diff <= total / 2) {
          screen.setAttribute("data-pos", "hidden-right");
        } else {
          screen.setAttribute("data-pos", "hidden-left");
        }
      });

      labelEl.textContent = proj.slides[activeIdx].label;
      counterEl.textContent = `${padZero(activeIdx + 1)} /${padZero(total)}`;

      dots.forEach((d, idx) => {
        d.classList.toggle("active", idx === activeIdx);
      });
    }

    // Clic en las pantallas laterales en escritorio para girar el carrusel
    screens.forEach((screen, idx) => {
      screen.addEventListener("click", () => {
        if (idx !== activeIdx) {
          updateCarousel(idx);
        }
      });
    });

    // Clic en los puntos indicadores
    dots.forEach((dot, idx) => {
      dot.addEventListener("click", () => updateCarousel(idx));
    });

    // Flechas < y >
    prevBtn.addEventListener("click", () => updateCarousel(activeIdx - 1));
    nextBtn.addEventListener("click", () => updateCarousel(activeIdx + 1));

    // Deslizamiento táctil (swipe) en móvil
    let touchStartX = 0;
    stage.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );

    stage.addEventListener(
      "touchend",
      (e) => {
        const touchEndX = e.changedTouches[0].screenX;
        const delta = touchEndX - touchStartX;
        if (Math.abs(delta) > 40) {
          if (delta < 0) {
            updateCarousel(activeIdx + 1);
          } else {
            updateCarousel(activeIdx - 1);
          }
        }
      },
      { passive: true }
    );

    // Inicializar posiciones
    updateCarousel(0);
  });
}

renderProjects();

// 2. Menú móvil
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// 3. Modal de contacto directo a WhatsApp
const contactBackdrop = document.getElementById("contact-backdrop");
const contactModal = document.getElementById("contact-modal");
const closeContactBtn = document.getElementById("close-contact");
const openContactBtn = document.getElementById("open-contact-modal");
const typeSelect = document.getElementById("q-type");

function openContactModal(presetTopic) {
  if (!contactModal || !contactBackdrop) return;

  if (presetTopic && typeSelect) {
    const matchingOption = Array.from(typeSelect.options).find((opt) => opt.value === presetTopic);
    if (matchingOption) {
      typeSelect.value = presetTopic;
    }
  }

  contactBackdrop.classList.add("open");
  contactModal.classList.add("open");
  contactModal.setAttribute("aria-hidden", "false");
}

function closeContactModal() {
  if (!contactModal || !contactBackdrop) return;
  contactBackdrop.classList.remove("open");
  contactModal.classList.remove("open");
  contactModal.setAttribute("aria-hidden", "true");
}

if (openContactBtn) {
  openContactBtn.addEventListener("click", () => openContactModal("Landing Page Esencial"));
}

document.querySelectorAll("[data-open-quote]").forEach((btn) => {
  btn.addEventListener("click", () => {
    openContactModal(btn.getAttribute("data-open-quote"));
  });
});

if (closeContactBtn) closeContactBtn.addEventListener("click", closeContactModal);
if (contactBackdrop) contactBackdrop.addEventListener("click", closeContactModal);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeContactModal();
  }
});

// Envío del formulario a WhatsApp
const portfolioForm = document.getElementById("portfolio-form");
const qError = document.getElementById("q-error");

if (portfolioForm && qError) {
  portfolioForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("q-name").value.trim();
    const business = document.getElementById("q-business").value.trim();
    const type = document.getElementById("q-type").value;
    const msg = document.getElementById("q-msg").value.trim();

    if (!name) {
      qError.textContent = "Por favor, escribe tu nombre antes de continuar.";
      return;
    }

    qError.textContent = "";

    const lines = [
      "*CONSULTA DESDE PORTAFOLIO WEB*",
      "----------------------------------------",
      "*Nombre:* " + name,
      business ? "*Negocio:* " + business : null,
      "*Servicio:* " + type,
      msg ? "*Detalles:* " + msg : null,
      "----------------------------------------"
    ].filter(Boolean);

    const url = `https://wa.me/${MY_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
    const win = window.open(url, "_blank", "noopener,noreferrer");
    if (!win) {
      window.location.assign(url);
    }
    closeContactModal();
  });
}
