
"use strict";

// ========================================
// 1. SAMPLE OPPORTUNITY DATA
// ========================================

// Demonstration records only.
// Replace these with verified opportunities before launch.

const opportunities = [
  {
    id: 1,
    title: "International Undergraduate Scholarship",
    category: "Scholarship",
    country: "International",
    funding: "Demo funding information",
    deadline: "2027-06-30",
    added: "2026-11-25",
    description:
      "An illustrative scholarship listing showing how undergraduate funding opportunities will be presented.",
    image:
      "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=700",
    officialUrl: null,
    eligibility: "Eligibility to be confirmed",
    featured: true
  },
  {
    id: 2,
    title: "Youth Professional Internship",
    category: "Internship",
    country: "International",
    funding: "Demo compensation information",
    deadline: "2027-03-15",
    added: "2026-11-27",
    description:
      "An illustrative professional internship listing for young people seeking practical experience.",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=700",
    officialUrl: null,
    eligibility: "Eligibility to be confirmed",
    featured: true
  },
  {
    id: 3,
    title: "International Student Exchange",
    category: "Exchange",
    country: "International",
    funding: "Demo funding information",
    deadline: "2027-04-20",
    added: "2026-11-29",
    description:
      "An illustrative exchange program showing how international learning opportunities will appear.",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=700",
    officialUrl: null,
    eligibility: "Eligibility to be confirmed",
    featured: true
  },
  {
    id: 4,
    title: "Young Leaders Fellowship",
    category: "Fellowship",
    country: "International",
    funding: "Demo program information",
    deadline: "2027-05-10",
    added: "2026-11-20",
    description:
      "An illustrative fellowship listing for young people interested in personal and professional development.",
    image:
      "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=700",
    officialUrl: null,
    eligibility: "Eligibility to be confirmed",
    featured: false
  },
  {
    id: 5,
    title: "Global Education Opportunity",
    category: "Scholarship",
    country: "Europe",
    funding: "Demo funding information",
    deadline: "2027-07-15",
    added: "2026-11-28",
    description:
      "An illustrative international education opportunity for the scholarship discovery interface.",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=700",
    officialUrl: null,
    eligibility: "Eligibility to be confirmed",
    featured: false
  },
  {
    id: 6,
    title: "Emerging Talent Internship",
    category: "Internship",
    country: "Africa",
    funding: "Demo compensation information",
    deadline: "2027-02-15",
    added: "2026-11-26",
    description:
      "An illustrative internship listing demonstrating the platform's regional opportunity categories.",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=700",
    officialUrl: null,
    eligibility: "Eligibility to be confirmed",
    featured: false
  }
];

// ========================================
// 2. DOM ELEMENTS
// ========================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortFilter = document.getElementById("sortFilter");

const opportunityGrid =
  document.getElementById("opportunityGrid");

const resultCount =
  document.getElementById("resultCount");

const filterChips =
  document.getElementById("filterChips");

const detailDialog =
  document.getElementById("detailDialog");

// ========================================
// 3. MOBILE NAVIGATION
// ========================================

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");

  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation"
  );
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});

// ========================================
// 4. UTILITY FUNCTIONS
// ========================================

function formatDate(dateString) {
  if (!dateString) return "Not specified";

  const date = new Date(dateString + "T00:00:00");

  if (Number.isNaN(date.getTime())) {
    return "Not specified";
  }

  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    year: "numeric"
  }).format(date);
}

function getDeadlineStatus(dateString) {
  if (!dateString) return "Deadline not specified";

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const deadline = new Date(dateString + "T00:00:00");
  const difference = Math.ceil(
    (deadline - today) / (1000 * 60 * 60 * 24)
  );

  if (Number.isNaN(difference)) {
    return "Deadline not specified";
  }

  if (difference < 0) return "Past deadline";
  if (difference === 0) return "Deadline today";
  if (difference <= 30) return `${difference} days left`;

  return `Deadline: ${formatDate(dateString)}`;
}

function createElement(tag, className, text) {
  const element = document.createElement(tag);

  if (className) {
    element.className = className;
  }

  if (text !== undefined) {
    element.textContent = text;
  }

  return element;
}

// ========================================
// 5. RENDER OPPORTUNITIES
// ========================================

function renderOpportunities(items) {
  opportunityGrid.replaceChildren();

  resultCount.textContent =
    `${items.length} ${items.length === 1 ? "result" : "results"}`;

  if (items.length === 0) {
    const empty = createElement("div", "empty-state");

    const heading = createElement(
      "h3",
      "",
      "Nothing found just yet."
    );

    const message = createElement(
      "p",
      "",
      "Try another keyword or category to explore more."
    );

    empty.append(heading, message);
    opportunityGrid.appendChild(empty);

    return;
  }

  items.forEach(item => {
    const card = createElement("article", "opportunity-card");

    const image = createElement("img", "opportunity-image");
    image.src = item.image;
    image.alt = item.title;
    image.loading = "lazy";

    image.addEventListener("error", () => {
      image.style.display = "none";
    });

    const info = createElement("div", "opportunity-info");

    const topline = createElement("div", "card-topline");

    const category = createElement(
      "span",
      "opportunity-type",
      item.category
    );

    const demo = createElement(
      "span",
      "demo-label",
      "DEMO LISTING"
    );

    topline.append(category, demo);

    const title = createElement("h3", "", item.title);

    const description = createElement(
      "p",
      "",
      item.description
    );

    const meta = createElement("div", "card-meta");

    const country = createElement(
      "span",
      "",
      `⌖ ${item.country}`
    );

    const funding = createElement(
      "span",
      "",
      `◈ ${item.funding}`
    );

    meta.append(country, funding);

    const bottom = createElement("div", "card-bottom");

    const deadline = createElement(
      "span",
      "deadline-tag",
      getDeadlineStatus(item.deadline)
    );

    const detailsButton = createElement(
      "button",
      "card-link",
      "View details →"
    );

    detailsButton.type = "button";

    detailsButton.addEventListener("click", () => {
      openOpportunity(item.id);
    });

    bottom.append(deadline, detailsButton);

    info.append(topline, title, description, meta, bottom);

    card.append(image, info);

    opportunityGrid.appendChild(card);
  });
}

// ========================================
// 6. SEARCH, FILTER AND SORT
// ========================================

let activeCategory = "All";

function getFilteredOpportunities() {
  const searchTerm = searchInput.value
    .trim()
    .toLowerCase();

  let filtered = opportunities.filter(item => {

    const matchesCategory =
      activeCategory === "All" ||
      item.category === activeCategory;

    const searchableText = [
      item.title,
      item.category,
      item.country,
      item.description,
      item.funding
    ].join(" ").toLowerCase();

    const matchesSearch =
      searchableText.includes(searchTerm);

    return matchesCategory && matchesSearch;
  });

  const sortMode = sortFilter.value;

  if (sortMode === "deadline") {
    filtered.sort((a, b) => {
      return a.deadline.localeCompare(b.deadline);
    });
  }

  if (sortMode === "latest") {
    filtered.sort((a, b) => {
      return b.added.localeCompare(a.added);
    });
  }

  if (sortMode === "featured") {
    filtered.sort((a, b) => {
      return Number(b.featured) - Number(a.featured);
    });
  }

  return filtered;
}

function updateDiscovery() {
  const results = getFilteredOpportunities();
  renderOpportunities(results);
  updateActiveChips();
}

// ========================================
// 7. FILTER INTERACTIONS
// ========================================

searchInput.addEventListener("input", updateDiscovery);

categoryFilter.addEventListener("change", () => {
  activeCategory = categoryFilter.value;
  updateDiscovery();
});

sortFilter.addEventListener("change", updateDiscovery);

filterChips.addEventListener("click", event => {
  const button = event.target.closest("[data-category]");

  if (!button) return;

  activeCategory = button.dataset.category;
  categoryFilter.value = activeCategory;

  updateDiscovery();
});

function updateActiveChips() {
  filterChips.querySelectorAll(".filter-chip").forEach(chip => {
    const isActive =
      chip.dataset.category === activeCategory;

    chip.classList.toggle("active", isActive);

    chip.setAttribute("aria-pressed", String(isActive));
  });
}

// Category cards also filter the discovery section.

document.querySelectorAll(".category-card").forEach(card => {
  card.addEventListener("click", () => {
    activeCategory = card.dataset.category;
    categoryFilter.value = activeCategory;

    updateDiscovery();

    document.getElementById("discover").scrollIntoView({
      behavior: "smooth"
    });
  });
});

// ========================================
// 8. OPPORTUNITY DETAILS
// ========================================

function openOpportunity(id) {
  const item = opportunities.find(
    opportunity => opportunity.id === id
  );

  if (!item) return;

  document.getElementById("detailCategory").textContent =
    `${item.category} / DEMONSTRATION`;

  document.getElementById("detailTitle").textContent =
    item.title;

  document.getElementById("detailDescription").textContent =
    item.description;

  const meta = document.getElementById("detailMeta");

  meta.replaceChildren();

  [
    `Location: ${item.country}`,
    `Funding: ${item.funding}`,
    `Deadline: ${formatDate(item.deadline)}`,
    `Eligibility: ${item.eligibility}`
  ].forEach(text => {
    meta.appendChild(createElement("div", "", text));
  });

  document.getElementById("detailNote").textContent =
    "This is a demonstration listing, not a verified opportunity. Official information and application links will be added after verification.";

  const officialLink = document.getElementById("detailLink");

  officialLink.hidden = !item.officialUrl;

  if (item.officialUrl) {
    officialLink.href = item.officialUrl;
  } else {
    officialLink.removeAttribute("href");
  }

  detailDialog.showModal();
}

document.getElementById("dialogClose").addEventListener(
  "click",
  () => detailDialog.close()
);

detailDialog.addEventListener("click", event => {
  if (event.target === detailDialog) {
    detailDialog.close();
  }
});

// ========================================
// 9. FOOTER YEAR
// ========================================

document.getElementById("currentYear").textContent =
  new Date().getFullYear();

// ========================================
// 10. INITIALIZE WEBSITE
// ========================================

updateDiscovery();
