const articlesData = [
  {
    id: 1,
    title:
      "Inspektorat Lobar Terima Aduan Non-ASN Non-Database Terkait Dugaan Pungli",
    category: "Daerah",
    summary:
      "Pemerintah Daerah Lombok Barat melalui Inspektorat membuka hotline pengaduan bagi tenaga non-ASN non-database yang telah diputus kontrak.",
    date: "November 3, 2025",
    image: "https://source.unsplash.com/800x600/?report,office",
    views: 345,
  },
  {
    id: 2,
    title:
      "Hidupkan Wisata Bahari, 'Meninting Begaawe' Punya Peluang Masuk Kalender Event Lobar",
    category: "Pariwisata",
    summary:
      "Kegiatan budaya dan wisata bahari Meninting Begaawe jilid II yang digelar di pesisir Pantai Meninting berhasil menarik ribuan pengunjung.",
    date: "November 3, 2025",
    image: "https://source.unsplash.com/800x600/?beach,festival",
    views: 512,
  },
  {
    id: 3,
    title:
      "Honorer Disuruh Melapor Jika Dimintai Uang, Pemkab Lobar Buka Hotline Pengaduan",
    category: "Daerah",
    summary:
      "Pemkab Lombok Barat membuka layanan pengaduan bagi masyarakat dan tenaga honorer non-database yang pernah dimintai uang.",
    date: "November 2, 2025",
    image: "https://source.unsplash.com/800x600/?helpdesk,hotline",
    views: 230,
  },
  {
    id: 4,
    title:
      "Polisi Tangkap Oknum Tukang Parkir Terduga Pelaku Penganiayaan Wanita di Pancor",
    category: "Kriminal",
    summary:
      "Tim gabungan berhasil menangkap seorang pria berinisial AR yang diduga menganiaya seorang wanita di Pancor.",
    date: "November 1, 2025",
    image: "https://source.unsplash.com/800x600/?police,crime",
    views: 410,
  },
  {
    id: 5,
    title: "Pemprov NTB Mulai Persiapkan Pembahasan UMP 2026",
    category: "Ekonomi",
    summary:
      "Pemerintah provinsi NTB mulai mempersiapkan pembahasan besaran Upah Minimum Provinsi untuk tahun 2026.",
    date: "October 28, 2025",
    image: "https://source.unsplash.com/800x600/?economy,meeting",
    views: 278,
  },
  {
    id: 6,
    title: "Festival Kuliner Lokal Dukung UMKM",
    category: "Ragam",
    summary:
      "Festival kuliner menampilkan puluhan UMKM kuliner lokal dengan target meningkatkan ekonomi kreatif di Lombok.",
    date: "October 25, 2025",
    image: "https://source.unsplash.com/800x600/?food,market",
    views: 198,
  },
  {
    id: 7,
    title: "Tips Aman Berwisata Saat Musim Hujan",
    category: "Tips & Trik",
    summary:
      "Panduan singkat bagi wisatawan untuk tetap aman dan nyaman saat berkunjung ke destinasi pada musim hujan.",
    date: "October 20, 2025",
    image: "https://source.unsplash.com/800x600/?travel,tips",
    views: 154,
  },
];

// utility to escape HTML
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function renderArticles(list, title) {
  const container = document.getElementById("articles");
  container.innerHTML = "";
  if (title) {
    const h = document.createElement("h2");
    h.className = "page-title";
    h.textContent = title;
    container.appendChild(h);
  }
  list.forEach((a) => {
    const el = document.createElement("article");
    el.className = "article";
    el.innerHTML = `
      <img src="${a.image}" alt="${escapeHtml(a.title)}" loading="lazy" />
      <div class="meta">
        <span class="cat">${escapeHtml(a.category)}</span>
        <h2>${escapeHtml(a.title)}</h2>
        <p>${escapeHtml(a.summary)}</p>
        <div class="date">${escapeHtml(a.date)}</div>
      </div>
    `;
    container.appendChild(el);
  });
}

function renderPopular() {
  const list = document.getElementById("popularList");
  if (!list) return;
  const top = [...articlesData].sort((x, y) => y.views - x.views).slice(0, 6);
  list.innerHTML = "";
  top.forEach((a) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <img src="${a.image}" alt="${escapeHtml(a.title)}" />
      <div>
        <div class="pop-title">${escapeHtml(a.title)}</div>
        <div class="pop-meta">${escapeHtml(a.date)}</div>
      </div>
    `;
    list.appendChild(li);
  });
}

function doSearch(q) {
  q = q.trim().toLowerCase();
  if (!q) {
    initPage();
    return;
  }
  const filtered = articlesData.filter((a) => {
    return (a.title + " " + a.summary + " " + a.category)
      .toLowerCase()
      .includes(q);
  });
  renderArticles(filtered, "Hasil Pencarian: " + q);
}

function initPage() {
  const page = document.body.getAttribute("data-page") || "index";
  // decide which articles to show based on page
  let filtered = articlesData;
  let title = "Berita Terbaru";
  if (page === "index" || page === "berita-utama") {
    title = "Berita Utama";
  } else if (page === "insider") {
    filtered = articlesData.filter(
      (a) =>
        a.category.toLowerCase().includes("pariwisata") ||
        a.category.toLowerCase().includes("ragam")
    );
    title = "Insider";
  } else if (page === "kriminal") {
    filtered = articlesData.filter(
      (a) => a.category.toLowerCase() === "kriminal"
    );
    title = "Kriminal";
  } else if (page === "daerah") {
    filtered = articlesData.filter(
      (a) => a.category.toLowerCase() === "daerah"
    );
    title = "Daerah";
  } else if (page === "nasional") {
    filtered = articlesData.filter(
      (a) =>
        a.category.toLowerCase() === "ekonomi" ||
        a.category.toLowerCase() === "nasional"
    );
    title = "Nasional";
  } else if (page === "ragam") {
    filtered = articlesData.filter(
      (a) =>
        a.category.toLowerCase() === "ragam" ||
        a.category.toLowerCase() === "pariwisata"
    );
    title = "Ragam";
  } else if (page === "tips-trik") {
    filtered = articlesData.filter((a) =>
      a.category.toLowerCase().includes("tips")
    );
    title = "Tips & Trik";
  }
  renderArticles(filtered, title);
}

document.addEventListener("DOMContentLoaded", () => {
  renderPopular();
  initPage();

  const input = document.getElementById("searchInput");
  const btn = document.getElementById("searchBtn");
  if (btn) btn.addEventListener("click", () => doSearch(input.value));
  if (input)
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") doSearch(input.value);
    });

  // set active nav link
  const links = document.querySelectorAll(".nav a");
  links.forEach((a) => {
    const href = a.getAttribute("href");
    if (window.location.pathname.endsWith(href)) a.classList.add("active");
    // for index.html
    if (
      href === "index.html" &&
      (window.location.pathname.endsWith("/") ||
        window.location.pathname.endsWith("index.html"))
    )
      a.classList.add("active");
  });
});
