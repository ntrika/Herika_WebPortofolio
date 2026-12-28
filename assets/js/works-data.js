/* WORKS-DATA.JS — tempat menyimpan daftar karya & logika filter halaman Works.
   Kalau mau nambah karya/proyek baru, cukup copy-paste 1 blok { ... } di dalam worksData. */

const worksData = [
  {
    title: "National Summit 2026",
    category: "activities", // Pilihan: activities, competitions, organizations, training, projects
    label: "Activity",
    year: "2026",
    desc: "Beasiswa, Brand Ambassador, and personal growth.",
    link: "../works/National_Summit.html"
  },
  {
    title: "Punctual Bakti BCA",
    category: "competitions",
    label: "Competition",
    year: "2026",
    desc: "Business Case Competition.",
    link: "../works/punctual.html"
  },
  {
    title: "Fermented Ubi and Fish Innovation for Nutrition (FUSION)",
    category: "competitions",
    label: "Competition",
    year: "2026",
    desc: "Scientific Poster Competition.",
    link: "../works/FUSION.html"
  },
  {
    title: "Road to 9th IndonesiaNEXT",
    category: "activities",
    label: "Activity",
    year: "2026",
    desc: "Digital skills, new perspectives, and continuous learning.",
    link: "../works/indonesianext.html"
  },
  {
    title: "MIPI-ILPC",
    category: "competitions",
    label: "Competition",
    year: "2025",
    desc: "Competition.",
    link: "../works/MIPI.html"
  },
  {
    title: "MIPA dan Komputer",
    category: "competitions",
    label: "Competition",
    year: "2025",
    desc: "Competition.",
    link: "../works/MIPA_COM.html"
  },
  {
    title: "OSIS",
    category: "organizations",
    label: "Organization",
    year: "2024",
    desc: "Organization Internal.",
    link: "../works/OSIS.html"
  },
  {
    title: "Festival Pelajar Nusantara",
    category: "organizations",
    label: "Organization",
    year: "2024",
    desc: "Organization External.",
    link: "../works/FPN_LPP_RRI.html"
  },
  {
    title: "Computer Operator Assistant LKP Prestasi",
    category: "training",
    label: "Training",
    year: "2024",
    desc: "Training.",
    link: "../works/LKP.html"
  },
  {
    title: "Safety and Fire Fighting",
    category: "training",
    label: "Training",
    year: "2024",
    desc: "Training.",
    link: "../works/Safety & Fire Fighting Training.html"
  }
  /* CONTOH KALAU MAU NAMBAH PROYEK BARU NANTI:
  ,
  {
    title: "Nama Proyek Baru",
    category: "projects",
    label: "Project",
    year: "2026",
    desc: "Deskripsi singkat proyekmu.",
    link: "../works/nama-file-baru.html"
  }
  */
];

// LOGIKA RENDER & FILTER (jangan diubah kecuali perlu)
const workListEl = document.getElementById("work-list");
const filterButtons = document.querySelectorAll(".filter-btn");

function renderWorks(filter = "all") {
  if (!workListEl) return;

  const filtered = filter === "all"
    ? worksData
    : worksData.filter((item) => item.category === filter);

  // Jika kategori belum ada isinya (misal: Projects masih kosong)
  if (filtered.length === 0) {
    workListEl.innerHTML = `<p class="works-empty">Belum ada item di kategori ini. Segera hadir!</p>`;
    return;
  }

  // Render kartu 2 kolom
  workListEl.innerHTML = filtered.map((item) => `
    <a class="work-item" href="${item.link}" data-category="${item.category}">
      <div class="work-meta">
        <span class="work-tag">${item.label}</span>
        <span class="work-year">${item.year}</span>
      </div>
      <h2>${item.title}</h2>
      <p class="detail_work">╰➤ ${item.desc}</p>
    </a>
  `).join("");
}

// Jalankan pertama kali (tampilkan semua)
renderWorks("all");

// Saat tombol filter diklik
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    renderWorks(btn.dataset.filter);
  });
});