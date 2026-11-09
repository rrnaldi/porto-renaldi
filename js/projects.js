// ======================================
// PROJECT DATABASE
// ======================================

const projects = [
  {
    title: "SQL Testing — HRIS Database",
    category: "Database / SQL Testing",
    description:
      "Pengujian database HRIS menggunakan SQL melalui DBeaver. Test case disusun menggunakan spreadsheet untuk memvalidasi data dan hasil eksekusi query.",
    link: "projects/sqltesting.html",
  },
  {
    title: "API Testing — DummyJSON",
    category: "API Testing",
    description:
      "Pengujian REST API menggunakan Postman pada DummyJSON untuk memvalidasi request, response, status code, dan automated testing.",
    link: "projects/apitesting.html",
  },

  {
    title: "QA Manual Testing — Final Project",
    category: "QA / Software Testing",
    description:
      "Proyek akhir Bootcamp QA Manual: pembuatan test case, pelaporan bug, dan pengujian API menggunakan Postman.",
    link: "projects/qa-project.html",
  },

  {
    title: "QA Testing — Manual & Automation (SauceDemo)",
    category: "QA Testing",
    description:
      "Pengujian website SauceDemo menggunakan manual testing serta automation testing dengan Playwright.",
    link: "projects/qaproject2.html",
  },

  {
    title: "Undangan-App",
    category: "Web Development",
    description:
      "Website Undangan yang dibuat menggunakan Laravel dan Tailwind CSS.",
    link: "projects/undangan.html",
  },

  {
    title: "Company Profile",
    category: "Web Development",
    description:
      "Website Company Profile yang dibuat menggunakan Laravel Blade dan Tailwind CSS.",
    link: "projects/company.html",
  },

  {
    title: "PPKO",
    category: "Web Development",
    description:
      "Aplikasi Permintaan Pelayanan Kendaraan Operasional berbasis Laravel.",
    link: "projects/ppko.html",
  },

  // Project ke-7 (disembunyikan di awal)
  {
    title: "Manajemen Gudang",
    category: "Web Development",
    description:
      "Warehouse Management System (WMS) yang dibuat menggunakan Laravel untuk membantu proses pengelolaan stok gudang.",
    link: "projects/manajemen.html",
  },
];

// ======================================
// SETTINGS
// ======================================

const SHOW_LIMIT = 6;

const projectsContainer = document.getElementById("projects-container");
const toggleButton = document.getElementById("toggle-projects");

let showAll = false;

// ======================================
// CREATE CARD
// ======================================

function createProjectCard(project, index) {
  return `
    <div
      class="group bg-white border border-[#e2e8f0] rounded-2xl p-6 hover:border-[#1f2937] hover:shadow-lg transition-all duration-300"
      data-aos="fade-up"
    >
      <div class="flex justify-between items-start mb-6">
        <span
          class="font-mono text-xs text-[#0891b2] bg-[#f1f5f9] px-2.5 py-1 rounded-full"
        >
          ${String(index + 1).padStart(2, "0")}
        </span>

        <span class="text-xs font-semibold text-[#64748b]">
          ${project.category}
        </span>
      </div>

      <h3 class="text-lg font-bold mb-2">
        ${project.title}
      </h3>

      <p class="text-[#64748b] text-sm leading-relaxed mb-6">
        ${project.description}
      </p>

      <a
        href="${project.link}"
        class="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0891b2] group-hover:text-[#1f2937] transition"
      >
        Lihat Detail
        <i class="fa-solid fa-arrow-right text-xs"></i>
      </a>
    </div>
  `;
}

// ======================================
// RENDER
// ======================================

function renderProjects() {
  if (!projectsContainer) return;

  projectsContainer.innerHTML = "";

  const list = showAll ? projects : projects.slice(0, SHOW_LIMIT);

  list.forEach((project, index) => {
    projectsContainer.innerHTML += createProjectCard(project, index);
  });

  // Refresh AOS
  if (typeof AOS !== "undefined") {
    AOS.refresh();
  }

  // Toggle Button
  if (!toggleButton) return;

  if (projects.length <= SHOW_LIMIT) {
    toggleButton.classList.add("hidden");
    return;
  }

  toggleButton.classList.remove("hidden");

  if (showAll) {
    toggleButton.innerHTML = `
      Sembunyikan Project
      <i class="fa-solid fa-chevron-up text-xs"></i>
    `;
  } else {
    toggleButton.innerHTML = `
      Lihat Project Lainnya
      <i class="fa-solid fa-chevron-down text-xs"></i>
    `;
  }
}

// ======================================
// BUTTON EVENT
// ======================================

if (toggleButton) {
  toggleButton.addEventListener("click", () => {
    showAll = !showAll;
    renderProjects();
  });
}

// ======================================
// INITIAL
// ======================================

renderProjects();
