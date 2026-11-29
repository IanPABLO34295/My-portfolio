
/* =========================================
   IAN ANUNDA — PORTFOLIO INTERACTIONS
========================================= */


/* NAVIGATION */

const pageSections = document.querySelectorAll(".page-section");
const navLinks = document.querySelectorAll(".nav-link, .mobile-nav [data-target]");
const mobileNav = document.getElementById("mobileNav");
const menuToggle = document.getElementById("menuToggle");

function showSection(id) {
  pageSections.forEach(section => {
    section.classList.toggle("active", section.id === id);
  });

  document.querySelectorAll(".desktop-nav .nav-link").forEach(link => {
    link.classList.toggle("active", link.dataset.target === id);
  });

  mobileNav.classList.remove("show");

  const icon = menuToggle.querySelector("i");
  icon.classList.remove("fa-xmark");
  icon.classList.add("fa-bars");

  window.scrollTo({ top: 0, behavior: "smooth" });
}

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    showSection(link.dataset.target);
  });
});

document.querySelectorAll("[data-target]").forEach(button => {
  button.addEventListener("click", () => {
    showSection(button.dataset.target);
  });
});


/* MOBILE MENU */

menuToggle.addEventListener("click", () => {
  mobileNav.classList.toggle("show");

  const icon = menuToggle.querySelector("i");

  icon.classList.toggle("fa-bars");
  icon.classList.toggle("fa-xmark");
});


/* HORIZONTAL CAROUSEL BUTTONS */

document.querySelectorAll("[data-scroll]").forEach(button => {
  button.addEventListener("click", () => {
    const track = document.getElementById(button.dataset.scroll);
    if (!track) return;

    const direction = Number(button.dataset.direction);

    track.scrollBy({
      left: direction * 330,
      behavior: "smooth"
    });
  });
});


/* PROJECT DATA */

const projectData = {

  redsan: {
    title: "REDSAN @30",
    category: "EVENT / SPONSORSHIP / OPERATIONS",
    location: "Carnivore Grounds — Nairobi",
    description:
      "A major anniversary celebration requiring the coordination of sponsors, suppliers, production, ticketing and guest experience.",
    role:
      "Sponsorship acquisition, event operations, logistics, stakeholder coordination and on-ground execution.",
    images: [
      "https://drive.google.com/thumbnail?id=1zPjBsfZP6HWExbEe10n8hgnfH4VHn9pM&sz=w1600"
    ],
    facts: [
      ["EVENT", "REDSAN @30 anniversary celebration"],
      ["SCALE", "2,500+ guest target"],
      ["MY CONTRIBUTION", "Sponsorship, logistics and operations"],
      ["PARTNERS", "Safaricom, Gen Africa, RwandAir and Nation Media Group"]
    ],
    media:
      "https://drive.google.com/file/d/1zPjBsfZP6HWExbEe10n8hgnfH4VHn9pM/view?usp=sharing"
  },

  mogo: {
    title: "MOGO COUNTRYWIDE BTL",
    category: "BRAND ACTIVATION / ROADSHOW",
    location: "Nationwide activation — Kenya",
    description:
      "A nationwide BTL activation designed to support logbook financing awareness and lead generation through strategically deployed Brand Ambassador teams and multiple roadshows.",
    role:
      "Team deployment and coordination, briefing, equipment, performance tracking, roadshow routes, locations, logistics and client communication.",
    images: [
      "https://drive.google.com/thumbnail?id=1rGuQJUfxPUpAkDvQcJ5BvkeVrZig1rWO&sz=w1600",
      "https://drive.google.com/thumbnail?id=1wh-qkK2mqWbS3g83w9sv4O0vYZGxwLu4&sz=w1600"
    ],
    facts: [
      ["THE BRIEF", "Support nationwide BTL activations"],
      ["EXECUTION", "Brand Ambassador teams and roadshows"],
      ["MY ROLE", "Deployment, coordination and field tracking"],
      ["FOCUS", "Lead generation and consumer engagement"]
    ]
  },

  vaal: {
    title: "VAAL REAL ESTATE LAUNCH",
    category: "EVENT MANAGEMENT / BRAND EXPERIENCE",
    location: "GTC — Nairobi",
    description:
      "A premium launch experience designed to introduce VAAL Estate while creating a polished environment for guests, stakeholders and the brand.",
    role:
      "Event coordination and execution support, guest experience, event logistics and operational coordination.",
    images: [
      "https://drive.google.com/thumbnail?id=1RVK7U219LjHQgzgMfbXFGBw8o0koKZ_k&sz=w1600"
    ],
    facts: [
      ["VENUE", "GTC, Nairobi"],
      ["DISCIPLINE", "Event management"],
      ["FOCUS", "Brand experience"],
      ["FORMAT", "Premium real estate launch"]
    ]
  },

  chan: {
    title: "CHAN 2024",
    category: "SPORTS / BRANDING / ACTIVATION",
    location: "Kasarani & Nyayo — Nairobi",
    description:
      "Marketing and branding support around the CHAN 2024 football tournament.",
    role:
      "Marketing and operations support, ATL/BTL logistics and venue coordination.",
    images: [
      "https://drive.google.com/thumbnail?id=1M1VFWdZApgsFeBFZA7fhfAn8zR3NRHJ_&sz=w1600",
      "https://drive.google.com/thumbnail?id=10382hWSjwxDLRJ8qqPVT_4CM2WB497Sy&sz=w1600"
    ],
    facts: [
      ["PROJECT", "CHAN 2024"],
      ["VENUES", "Kasarani and Nyayo"],
      ["FOCUS", "ATL / BTL logistics and branding"],
      ["ROLE", "Marketing and operations support"]
    ]
  },

  paint: {
    title: "PAINT THE RUN",
    category: "WELLNESS / EVENT MANAGEMENT",
    location: "WalkingTribe / WIN Group",
    description:
      "A wellness-focused experiential property bringing movement and community together.",
    role:
      "Planning, logistics, scheduling and event execution support.",
    images: [
      "https://drive.google.com/thumbnail?id=190JOQPV5PqLHWRl1WgOwIqKYbvrAzeNA&sz=w1600"
    ],
    facts: [
      ["ROLE", "Planning and event execution support"],
      ["EXPERIENCE", "Wellness and community engagement"],
      ["DISCIPLINE", "Event management and operations"]
    ]
  },

  spiro: {
    title: "SPIRO E-BIKES ROADSHOW",
    category: "ROADSHOW / FIELD MARKETING",
    location: "Kenya",
    description:
      "Field activation and roadshow execution designed to bring the Spiro E-bike experience directly to target audiences.",
    role:
      "Coordination of teams, routes, locations, field activity and real-time operational problem solving.",
    images: [
      "https://drive.google.com/thumbnail?id=17JnDNyzOgIuzfYw0zjU8xPL-l-aU-65i&sz=w1600",
      "https://drive.google.com/thumbnail?id=1v8wqlyx4OkQj6jK3JQGyhYn9KHpweZje&sz=w1600"
    ],
    facts: [
      ["PROJECT FOCUS", "Field activation and roadshow execution"],
      ["MY CONTRIBUTION", "Team and location coordination"],
      ["DISCIPLINE", "Experiential marketing and field operations"]
    ]
  },

  lulu: {
    title: "LULU & SHANGA",
    category: "BRAND EXPERIENCE / WATCH PARTY",
    location: "Multichoice / Shamba Café",
    description:
      "A watch-party experience built around entertainment, audience engagement and brand experience.",
    role:
      "Event coordination and guest experience support.",
    images: [
      "https://drive.google.com/thumbnail?id=1hbxuqt6VMVIYhJQlI86gkgQPsXlauowl&sz=w1600",
      "https://drive.google.com/thumbnail?id=1xfRTXd134QGrosm7GbaNSwPKUy2sYh8o&sz=w1600",
      "https://drive.google.com/thumbnail?id=1jR3AsYHuySdzbr5qtvLo1UIl9OKZGhSD&sz=w1600"
    ],
    facts: [
      ["CLIENT", "Multichoice"],
      ["FORMAT", "Watch party"],
      ["VENUE", "Shamba Café"],
      ["FOCUS", "Experience and engagement"]
    ]
  },

  additional: {
    title: "ADDITIONAL SELECTED WORK",
    category: "EVENTS / ACTIVATIONS / EXPERIENCES",
    location: "Kenya",
    description:
      "A selection of additional marketing, event and experiential projects.",
    role:
      "Marketing, coordination, event execution, client experience and activation support across multiple projects.",
    images: [],
    facts: [
      ["FURNITURE PALACE", "Easter activation — BTL / in-store activation"],
      ["MULTICHOICE → CANAL+", "Corporate / brand transition event"],
      ["ARSENAL VS MANCHESTER UNITED", "Multichoice sports watch party"],
      ["HANAN WIPES", "In-store consumer activations"],
      ["AFRICAN GUARANTEE FUND", "End Staff Party 2025 — corporate event"],
      ["KENYA-SWEDEN BIOECONOMY FAIR", "Business innovation fair — event operations"]
    ]
  }

};


/* PROJECT MODAL ELEMENTS */

const projectModal = document.getElementById("projectModal");
const slideImage = document.getElementById("slideImage");
const slideCount = document.getElementById("slideCount");

let currentProject = null;
let currentSlide = 0;


function openProject(key) {
  const project = projectData[key];
  if (!project) return;

  currentProject = project;
  currentSlide = 0;

  document.getElementById("modalCategory").textContent = project.category;
  document.getElementById("modalTitle").textContent = project.title;
  document.getElementById("modalLocation").textContent = project.location;
  document.getElementById("modalDescription").textContent = project.description;
  document.getElementById("modalRole").textContent = project.role;

  const factsContainer = document.getElementById("modalFacts");

  factsContainer.innerHTML = project.facts.map(fact => `
    <div class="modal-fact">
      <strong>${escapeHTML(fact[0])}</strong>
      <span>${escapeHTML(fact[1])}</span>
    </div>
  `).join("");

  updateSlideshow();

  openModal(projectModal);
}


function updateSlideshow() {
  if (!currentProject) return;

  const images = currentProject.images;

  if (!images || images.length === 0) {
    slideImage.removeAttribute("src");
    slideImage.alt = "No project gallery image available";
    slideCount.textContent = "PROJECT DETAILS";
    document.getElementById("slidePrev").hidden = true;
    document.getElementById("slideNext").hidden = true;
    return;
  }

  document.getElementById("slidePrev").hidden = images.length < 2;
  document.getElementById("slideNext").hidden = images.length < 2;

  slideImage.style.opacity = "0";

  const nextSrc = images[currentSlide];

  const imageLoader = new Image();

  imageLoader.onload = () => {
    slideImage.src = nextSrc;
    slideImage.alt = currentProject.title;
    slideImage.style.opacity = "1";
  };

  imageLoader.onerror = () => {
    slideImage.src = "";
    slideImage.alt = "Image unavailable — check the original Google Drive sharing permissions";
    slideImage.style.opacity = "1";
  };

  imageLoader.src = nextSrc;

  slideCount.textContent =
    `${String(currentSlide + 1).padStart(2, "0")} / ${String(images.length).padStart(2, "0")}`;
}


function changeSlide(direction) {
  if (!currentProject || !currentProject.images.length) return;

  const total = currentProject.images.length;

  currentSlide = (currentSlide + direction + total) % total;

  updateSlideshow();
}


document.getElementById("slidePrev").addEventListener("click", () => {
  changeSlide(-1);
});

document.getElementById("slideNext").addEventListener("click", () => {
  changeSlide(1);
});


/* PROJECT CARD CLICK */

document.querySelectorAll(".project-card").forEach(card => {
  card.addEventListener("click", () => {
    openProject(card.dataset.project);
  });
});


/* CAREER DATA */

const careerData = {
  win: {
    date: "2025 — 2026",
    title: "WIN GROUP MEDIA AGENCY",
    description:
      "Experiential marketing, event management, client service, operations and project finance controls.",
    tasks: [
      "Supported Paint the Run 2025 and 2026 planning.",
      "Planned and executed REDSAN@30.",
      "Planned and executed African Guarantee Fund End Staff Party 2025.",
      "Managed WalkingTribe operations and monthly events.",
      "Supported Kenya-Sweden Bioeconomy & Business Innovation Fair.",
      "Managed project finance processes using Zoho Books and Zoho Expense.",
      "Tracked operational expenses, invoices and supporting documents."
    ]
  },

  redgiant: {
    date: "2024 — 2025",
    title: "RED GIANT MEDIA AGENCY",
    description:
      "Experiential marketing, BTL activations, roadshows, logistics and project controls.",
    tasks: [
      "CHAN 2024 branding at Kasarani and Nyayo.",
      "VAAL Estate launch at GTC.",
      "Mogo Roadshow Activation.",
      "Spiro E-bikes Roadshow.",
      "Furniture Palace Easter Activation.",
      "Hanan Wipes in-store activations.",
      "Multichoice to Canal+ transition event.",
      "Lulu & Shanga Series watch party."
    ]
  },

  ora: {
    date: "2023 — 2024",
    title: "ORAUND DIGITAL",
    description:
      "Digital support, content and data-related work.",
    tasks: [
      "Academic writing and content support.",
      "Data annotation.",
      "Search engine optimisation.",
      "Lead acquisition.",
      "Digital content support."
    ]
  },

  government: {
    date: "2023",
    title: "STATE DEPARTMENT FOR CORRECTIONAL SERVICES",
    description:
      "Administrative, data and performance support.",
    tasks: [
      "Data analysis.",
      "Excel and PowerPoint support.",
      "Performance contract support."
    ]
  }
};


/* CAREER POPUP */

const careerModal = document.getElementById("careerModal");

document.querySelectorAll(".career-card").forEach(card => {
  card.addEventListener("click", () => {
    const item = careerData[card.dataset.career];
    if (!item) return;

    document.getElementById("careerDate").textContent = item.date;
    document.getElementById("careerTitle").textContent = item.title;
    document.getElementById("careerDescription").textContent = item.description;

    document.getElementById("careerList").innerHTML =
      item.tasks.map(task => `<li>${escapeHTML(task)}</li>`).join("");

    openModal(careerModal);
  });
});


/* MODAL HELPERS */

function openModal(modal) {
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal(modal) {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");

  if (!document.querySelector(".modal.show")) {
    document.body.style.overflow = "";
  }
}

document.querySelectorAll("[data-close-modal]").forEach(button => {
  button.addEventListener("click", () => {
    closeModal(button.closest(".modal"));
  });
});

document.querySelectorAll(".modal").forEach(modal => {
  modal.addEventListener("click", event => {
    if (event.target === modal) closeModal(modal);
  });
});


/* BOOKING MODAL */

const bookingModal = document.getElementById("bookingModal");

document.querySelectorAll("[data-open-booking]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".modal.show").forEach(modal => {
      closeModal(modal);
    });

    openModal(bookingModal);
  });
});


/* KEYBOARD SUPPORT */

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    document.querySelectorAll(".modal.show").forEach(modal => {
      closeModal(modal);
    });

    mobileNav.classList.remove("show");
  }

  if (projectModal.classList.contains("show")) {
    if (event.key === "ArrowRight") changeSlide(1);
    if (event.key === "ArrowLeft") changeSlide(-1);
  }
});


/* BASIC HTML ESCAPING FOR DYNAMIC TEXT */

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}


/* TOUCH SWIPE FOR PROJECT SLIDESHOW */

let touchStartX = 0;

const slideshow = document.querySelector(".slideshow");

slideshow.addEventListener("touchstart", event => {
  touchStartX = event.changedTouches[0].screenX;
}, { passive: true });

slideshow.addEventListener("touchend", event => {
  const touchEndX = event.changedTouches[0].screenX;
  const difference = touchStartX - touchEndX;

  if (Math.abs(difference) > 45) {
    changeSlide(difference > 0 ? 1 : -1);
  }
}, { passive: true });


/* BOOKING FORM */

const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", event => {
  const submitButton = bookingForm.querySelector("button[type='submit']");

  if (!bookingForm.reportValidity()) {
    event.preventDefault();
    return;
  }

  submitButton.disabled = true;
  submitButton.innerHTML =
    'SENDING INQUIRY <i class="fa-solid fa-spinner fa-spin"></i>';

  // The form submits directly to FormSubmit.
  // Re-enable the button if the browser returns to this page.
});


/* LOGO IMAGE FALLBACK */

document.querySelectorAll(".brand img, .hero-image-frame img, .footer-logo img")
  .forEach(img => {
    img.addEventListener("error", () => {
      if (!img.src.endsWith("logo.png")) {
        img.src = "logo.png";
      }
    });
  });


/* STARTUP */

showSection("home");

console.log("Ian Anunda portfolio is ready.");
