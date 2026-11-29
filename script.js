
/* =========================================
   IAN ANUNDA — PORTFOLIO INTERACTIONS
========================================= */

const emailAddress = "pabloian7215@gmail.com";

/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mobileNav.classList.toggle("show");

  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.innerHTML = isOpen
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
});

mobileNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("show");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
  });
});

/* =========================================
   ACTIVE NAVIGATION
========================================= */

const navLinks = document.querySelectorAll(".nav-link");
const pageSections = document.querySelectorAll("main > section[id]");

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${entry.target.id}`
        );
      });
    }
  });
}, {
  rootMargin: "-30% 0px -55% 0px"
});

pageSections.forEach(section => sectionObserver.observe(section));

/* =========================================
   HORIZONTAL CAROUSEL CONTROLS
========================================= */

document.querySelectorAll("[data-scroll]").forEach(button => {
  button.addEventListener("click", () => {
    const track = document.getElementById(button.dataset.scroll);
    const direction = Number(button.dataset.direction);

    if (!track) return;

    track.scrollBy({
      left: direction * Math.min(track.clientWidth * 0.8, 650),
      behavior: "smooth"
    });
  });
});

/* Drag-to-scroll for desktop */

document.querySelectorAll(".horizontal-track").forEach(track => {
  let pressed = false;
  let startX = 0;
  let initialScroll = 0;

  track.addEventListener("mousedown", event => {
    if (event.target.closest("button")) return;

    pressed = true;
    startX = event.pageX;
    initialScroll = track.scrollLeft;
    track.classList.add("dragging");
  });

  window.addEventListener("mouseup", () => {
    pressed = false;
    track.classList.remove("dragging");
  });

  track.addEventListener("mouseleave", () => {
    pressed = false;
    track.classList.remove("dragging");
  });

  track.addEventListener("mousemove", event => {
    if (!pressed) return;

    event.preventDefault();

    const distance = event.pageX - startX;
    track.scrollLeft = initialScroll - distance;
  });
});

/* =========================================
   PROJECT INFORMATION
========================================= */

const projects = {
  redsan: {
    title: "REDSAN @30",
    subtitle: "Anniversary Celebration",
    category: "EVENT · SPONSORSHIP · OPERATIONS",
    location: "Carnivore Grounds — Nairobi",
    description:
      "A major anniversary celebration requiring coordination of sponsors, suppliers, production, ticketing and guest experience.",
    role:
      "Sponsorship acquisition, event operations, logistics, stakeholder coordination and on-ground execution.",
    details: [
      ["EVENT", "REDSAN @30 anniversary celebration."],
      ["SCALE", "A large-scale event with a 2,500+ guest target."],
      ["BUDGET", "The original portfolio records a KES 5M budget."],
      ["MY ROLE", "Sponsorship acquisition, logistics, event operations and coordination."],
      ["PARTNERS / CONNECTIONS", "Safaricom, Gen Africa, RwandAir and Nation Media Group."]
    ],
    images: [],
    media: "https://drive.google.com/file/d/1zPjBsfZP6HWExbEe10n8hgnfH4VHn9pM/view?usp=sharing"
  },

  mogo: {
    title: "MOGO",
    subtitle: "Countrywide BTL Activation",
    category: "BTL · ROADSHOW · FIELD MARKETING",
    location: "Kenya — Nationwide Activation",
    description:
      "A nationwide BTL activation supporting the deployment of Brand Ambassador teams and multiple roadshows.",
    role:
      "Team deployment and coordination, briefing, equipment, performance tracking, roadshow routes, location planning, logistics and client communication.",
    details: [
      ["THE BRIEF", "Support nationwide BTL activations through strategically deployed Brand Ambassador teams and multiple roadshows."],
      ["MY ROLE", "Team deployment, coordination, briefing, equipment and field activity."],
      ["EXECUTION", "Roadshow routes, location planning, logistics, performance tracking and client communication."],
      ["FOCUS", "Lead generation and consumer engagement."]
    ],
    images: [
      "https://drive.google.com/thumbnail?id=1rGuQJUfxPUpAkDvQcJ5BvkeVrZig1rWO&sz=w1600",
      "https://drive.google.com/thumbnail?id=1wh-qkK2mqWbS3g83w9sv4O0vYZGxwLu4&sz=w1200"
    ]
  },

  vaal: {
    title: "VAAL",
    subtitle: "Real Estate Launch",
    category: "EVENT MANAGEMENT · BRAND EXPERIENCE",
    location: "GTC — Nairobi",
    description:
      "A premium launch experience designed to introduce VAAL Estate while creating a polished environment for guests, stakeholders and the brand.",
    role:
      "Event coordination and execution support, guest experience, event logistics and operational coordination.",
    details: [
      ["VENUE", "GTC, Nairobi."],
      ["DISCIPLINE", "Event management."],
      ["FOCUS", "Brand experience and stakeholder engagement."],
      ["EXPERIENCE", "Premium real estate launch."]
    ],
    images: [
      "https://drive.google.com/thumbnail?id=1RVK7U219LjHQgzgMfbXFGBw8o0koKZ_k&sz=w1600"
    ]
  },

  chan: {
    title: "CHAN 2024",
    subtitle: "Sports Branding & Activation",
    category: "SPORTS · BRANDING · ACTIVATION",
    location: "Kasarani & Nyayo — Nairobi",
    description:
      "Branding and event support around the CHAN 2024 football tournament.",
    role:
      "Marketing and operations support, ATL/BTL logistics and venue coordination.",
    details: [
      ["PROJECT", "CHAN 2024."],
      ["VENUES", "Kasarani and Nyayo."],
      ["FOCUS", "ATL / BTL logistics and branding."],
      ["ROLE", "Marketing and operations support."]
    ],
    images: [
      "https://drive.google.com/thumbnail?id=1M1VFWdZApgsFeBFZA7fhfAn8zR3NRHJ_&sz=w1600",
      "https://drive.google.com/thumbnail?id=10382hWSjwxDLRJ8qqPVT_4CM2WB497Sy&sz=w1200"
    ]
  },

  paint: {
    title: "PAINT THE RUN",
    subtitle: "Wellness & Community Experience",
    category: "WELLNESS · COMMUNITY · EVENTS",
    location: "WalkingTribe / WIN Group",
    description:
      "A wellness-focused experiential property bringing movement and community together.",
    role:
      "Planning, logistics, scheduling and event execution support.",
    details: [
      ["ROLE", "Planning, logistics, scheduling and event execution support."],
      ["EXPERIENCE", "A wellness-focused experiential property bringing movement and community together."],
      ["DISCIPLINE", "Event management, operations and community experience."]
    ],
    images: [
      "https://drive.google.com/thumbnail?id=190JOQPV5PqLHWRl1WgOwIqKYbvrAzeNA&sz=w1600"
    ]
  },

  spiro: {
    title: "SPIRO E-BIKES",
    subtitle: "Roadshow Activation",
    category: "FIELD MARKETING · ROADSHOW",
    location: "Kenya",
    description:
      "Field activation and roadshow execution designed to bring the Spiro E-bike experience directly to target audiences.",
    role:
      "Coordination of teams, routes, locations, field activity and real-time operational problem solving.",
    details: [
      ["PROJECT FOCUS", "Field activation and roadshow execution designed to bring the Spiro E-bike experience directly to target audiences."],
      ["MY CONTRIBUTION", "Coordination of teams, routes, locations, field activity and real-time operational problem solving."],
      ["DISCIPLINE", "Experiential marketing and field operations."]
    ],
    images: [
      "https://drive.google.com/thumbnail?id=17JnDNyzOgIuzfYw0zjU8xPL-l-aU-65i&sz=w1600",
      "https://drive.google.com/thumbnail?id=1v8wqlyx4OkQj6jK3JQGyhYn9KHpweZje&sz=w1200"
    ]
  },

  lulu: {
    title: "LULU & SHANGA",
    subtitle: "Watch Party & Brand Experience",
    category: "ENTERTAINMENT · BRAND EXPERIENCE",
    location: "MultiChoice / Shamba Café",
    description:
      "A watch-party experience built around entertainment, audience engagement and brand experience.",
    role:
      "Event coordination and guest experience support.",
    details: [
      ["CLIENT", "MultiChoice."],
      ["FORMAT", "Watch party."],
      ["VENUE", "Shamba Café."],
      ["FOCUS", "Experience and engagement."]
    ],
    images: [
      "https://drive.google.com/thumbnail?id=1hbxuqt6VMVIYhJQlI86gkgQPsXlauowl&sz=w1600",
      "https://drive.google.com/thumbnail?id=1xfRTXd134QGrosm7GbaNSwPKUy2sYh8o&sz=w1200",
      "https://drive.google.com/thumbnail?id=1jR3AsYHuySdzbr5qtvLo1UIl9OKZGhSD&sz=w1200"
    ]
  },

  additional: {
    title: "ADDITIONAL SELECTED WORK",
    subtitle: "More Campaigns & Experiences",
    category: "EVENTS · ACTIVATIONS · BRAND EXPERIENCES",
    location: "Kenya",
    description:
      "A selection of additional marketing, event and experiential projects included in the original portfolio.",
    role:
      "Marketing, coordination, event execution, client experience and activation support across multiple projects.",
    details: [
      ["FURNITURE PALACE", "Easter activation — BTL / in-store activation."],
      ["MULTICHOICE → CANAL+", "Corporate / brand transition event."],
      ["ARSENAL VS MANCHESTER UNITED", "MultiChoice sports watch party."],
      ["HANAN WIPES", "In-store consumer activations."],
      ["AFRICAN GUARANTEE FUND", "End Staff Party 2025 — corporate event."],
      ["KENYA-SWEDEN BIOECONOMY FAIR", "Business innovation fair — event operations."]
    ],
    images: []
  }
};

/* =========================================
   PROJECT POPUP
========================================= */

const projectModal = document.getElementById("projectModal");
const projectModalContent = document.getElementById("projectModalContent");

function openModal(modal) {
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeModal(modal) {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");

  if (!document.querySelector(".modal.show")) {
    document.body.classList.remove("modal-open");
  }
}

function openProject(key) {
  const project = projects[key];
  if (!project) return;

  const gallery = project.images?.length
    ? `
      <div class="modal-gallery">
        ${project.images.map((src, index) => `
          <img src="${src}" alt="${project.title} project photograph ${index + 1}" loading="lazy">
        `).join("")}
      </div>
    `
    : "";

  const details = project.details?.length
    ? `
      <div class="modal-detail-grid">
        ${project.details.map(([heading, text]) => `
          <div class="modal-detail">
            <strong>${heading}</strong>
            <p>${text}</p>
          </div>
        `).join("")}
      </div>
    `
    : "";

  const media = project.media
    ? `<a class="modal-action" href="${project.media}" target="_blank" rel="noopener">OPEN PROJECT MEDIA <i class="fa-solid fa-arrow-up-right-from-square"></i></a>`
    : "";

  projectModalContent.innerHTML = `
    <span class="modal-kicker">${project.category}</span>
    <h2 class="modal-title" id="projectModalTitle">${project.title}<br><em>${project.subtitle}</em></h2>
    <p class="modal-location">${project.location}</p>
    ${gallery}
    <p class="modal-description">${project.description}</p>

    <div class="modal-detail-grid">
      <div class="modal-detail">
        <strong>MY ROLE</strong>
        <p>${project.role}</p>
      </div>
    </div>

    ${details}
    ${media}

    <button class="modal-action" data-modal-booking>
      DISCUSS A SIMILAR PROJECT <i class="fa-solid fa-arrow-right"></i>
    </button>
  `;

  openModal(projectModal);

  projectModalContent.querySelectorAll(".modal-gallery img").forEach(image => {
    image.addEventListener("click", () => openLightbox(image.src));
  });

  projectModalContent.querySelector("[data-modal-booking]").addEventListener("click", () => {
    closeModal(projectModal);
    openBooking();
  });
}

document.querySelectorAll("[data-project]").forEach(button => {
  button.addEventListener("click", () => openProject(button.dataset.project));
});

/* =========================================
   EXPERIENCE POPUPS
========================================= */

const experiences = {
  win: {
    company: "WIN Group Media Agency",
    role: "Growth Marketing & Finance Lead",
    date: "02 August 2025 — 06 September 2026",
    description:
      "Experiential marketing, event management, client service, operations and project finance controls.",
    responsibilities: [
      "Supported Paint the Run 2025 and 2026 planning.",
      "Planned and executed REDSAN@30.",
      "Planned and executed African Guarantee Fund End Staff Party 2025.",
      "Managed WalkingTribe operations and monthly events.",
      "Supported Kenya-Sweden Bioeconomy & Business Innovation Fair.",
      "Tracked and reconciled operational expenses using Zoho Expense.",
      "Prepared and checked invoices and supporting financial records.",
      "Worked with Zoho Books for project audits and finance reporting."
    ]
  },

  redgiant: {
    company: "Red Giant Media Agency",
    role: "Growth Marketing & Finance Lead",
    date: "September 2024 — 30 July 2025",
    description:
      "Experiential marketing, BTL activations, roadshows, logistics and project controls.",
    responsibilities: [
      "CHAN 2024 branding at Kasarani and Nyayo.",
      "VAAL Estate launch at GTC.",
      "Mogo Roadshow Activation.",
      "Spiro E-bikes Roadshow.",
      "Furniture Palace Easter Activation.",
      "Hanan Wipes in-store activations.",
      "MultiChoice to Canal+ transition event.",
      "Lulu & Shanga Series watch party."
    ]
  },

  ora: {
    company: "Oraund Digital",
    role: "Digital / Data / Content Support",
    date: "2023 — 2024",
    description:
      "Digital support, content and data-related work.",
    responsibilities: [
      "Academic writing and content support.",
      "Data annotation.",
      "Search engine optimisation.",
      "Lead acquisition.",
      "Digital content support."
    ]
  },

  government: {
    company: "State Department for Correctional Services",
    role: "Attachment",
    date: "2023",
    description:
      "Administrative, data and performance support.",
    responsibilities: [
      "Data analysis.",
      "Excel and PowerPoint support.",
      "Performance contract support."
    ]
  }
};

const experienceModal = document.getElementById("experienceModal");
const experienceModalContent = document.getElementById("experienceModalContent");

document.querySelectorAll("[data-experience]").forEach(button => {
  button.addEventListener("click", () => {
    const experience = experiences[button.dataset.experience];
    if (!experience) return;

    experienceModalContent.innerHTML = `
      <span class="modal-kicker">CAREER EXPERIENCE · ${experience.date}</span>
      <h2 class="modal-title" id="experienceModalTitle">${experience.company}</h2>
      <p class="modal-location">${experience.role}</p>
      <p class="modal-description">${experience.description}</p>

      <div class="modal-detail" style="margin-top:24px;">
        <strong>RESPONSIBILITIES & PROJECTS</strong>
        <ul>
          ${experience.responsibilities.map(item => `<li>${item}</li>`).join("")}
        </ul>
      </div>
    `;

    openModal(experienceModal);
  });
});

/* =========================================
   CLOSE MODALS
========================================= */

document.querySelectorAll("[data-close-modal]").forEach(element => {
  element.addEventListener("click", () => {
    const modal = element.closest(".modal");
    if (modal) closeModal(modal);
  });
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    document.querySelectorAll(".modal.show").forEach(closeModal);
    closeLightbox();
  }
});

/* =========================================
   EVENT BOOKING / ENQUIRY
========================================= */

const bookingModal = document.getElementById("bookingModal");

function openBooking() {
  openModal(bookingModal);
}

document.querySelectorAll("[data-open-booking]").forEach(button => {
  button.addEventListener("click", openBooking);
});

const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("clientName").value.trim();
  const company = document.getElementById("companyName").value.trim();
  const email = document.getElementById("clientEmail").value.trim();
  const phone = document.getElementById("clientPhone").value.trim();
  const project = document.getElementById("projectType").value;
  const date = document.getElementById("eventDate").value.trim();
  const location = document.getElementById("eventLocation").value.trim();
  const budget = document.getElementById("eventBudget").value.trim();
  const message = document.getElementById("projectMessage").value.trim();

  const subject = `Event / Activation Enquiry: ${project}`;

  const body = `
NEW EVENT / PROJECT ENQUIRY

Name: ${name}
Company / Brand: ${company || "Not provided"}
Email: ${email}
Phone: ${phone || "Not provided"}

Project type: ${project}
Proposed date: ${date || "Not provided"}
Location: ${location || "Not provided"}
Estimated budget: ${budget || "Not provided"}

PROJECT BRIEF:
${message}

--------------------------------
Sent through Ian Anunda's portfolio website.
  `;

  const mailto = `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  window.location.href = mailto;
});

/* =========================================
   IMAGE LIGHTBOX
========================================= */

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");

function openLightbox(src) {
  lightboxImage.src = src;
  lightbox.classList.add("show");
  lightbox.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  lightbox.classList.remove("show");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
}

document.querySelector("[data-close-lightbox]").addEventListener("click", closeLightbox);

lightbox.addEventListener("click", event => {
  if (event.target === lightbox) closeLightbox();
});

/* =========================================
   IMAGE ERROR HANDLING
========================================= */

document.querySelectorAll(".work-image img").forEach(image => {
  image.addEventListener("error", () => {
    image.style.opacity = "0";
    image.parentElement.style.background =
      "radial-gradient(circle, rgba(199,161,90,.15), transparent 65%), #171717";
  });
});

console.log("Ian Anunda portfolio ready.");
