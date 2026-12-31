// ============ DATA ============
const squad = {
  name: "Hybin group",
  tagline: "Kumpul, ngobrol, ngopi. Best junior geng based in Cirebon, Indonesia.",
  heroBg: "images/fotbar.jpg",
  about: "Kami adalah lingkaran anak masjid yang betah berlama-lama di teras setelah salam terakhir. Dari kajian ke kajian, dari ngobrol ringan sambil ngeteh bareng sampai kolaborasi program kebaikan. Di sini kami bagikan siapa kami, karya serta kegiatan yang kami jalankan, dan jejak ukhuwah yang kami bangun bersama.",

  biodata: {
    name: "Hybin group",
    based: "Cirebon, Indonesia",
    role: "anak soleh insyaallah",
    vibe: "futsal, obrolan, dan healing",
    member: "random"
  },
  what: [
    { title: "futsal", desc: "sparing futsal dengan orang orang random, sambil ngobrolin ide." },
    { title: "kajian", desc: "Kajian tentang berbagai topik yang menarik, sambil menikmati suasana." },
    { title: "bakar-bakar", desc: "Bakar-bakar ikan atau apapun, sambil bercanda dan berdiskusi." }
  ],
  achievements: [
    { value: "∞+", label: "Sparing Futsal" },
    { value: "10+", label: "Anggota Aktif" },
    { value: "∞++", label: "Kenangan" }
  ],
  members: [
    {
      slug: "utsman", nama: "utsman annahdy", panggilan: "utsman", jabatan: "Cogan Squad",
      bio: "TURU, turu adalah hal yg menantang.",
      foto: "images/owner.jpeg", skills: ["Ngoding", "Ngopi", "Debat"],
      sosmed: { instagram: "https://instagram.com/utsman", github: "https://github.com/utsman" }
    },
    {
      slug: "faiz", nama: "Faiz", panggilan: "Faiz <br>coming soon..", jabatan: "Menteri Galau",
      bio: "apa bae wis lah bingung.",
      foto: "images/about you.jpg", skills: ["Desain", "Fotografi", "Gitar"],
      sosmed: { instagram: "https://instagram.com/budi", tiktok: "https://tiktok.com/@budi" }
    },
    {
      slug: "luqman", nama: "luqman", panggilan: "luqman <br>coming soon..", jabatan: "mbuh",
      bio: "Yang selalu ingat siapa belum bayar kopi.",
      foto: "", skills: ["Barista", "Nulis", "Edit Video"],
      sosmed: { instagram: "https://instagram.com/citra" }
    },
    {
      slug: "wapik", nama: "wapik", panggilan: "wapik <br>coming soon..", jabatan: "bebas",
      bio: "Yang selalu ingat siapa belum bayar kopi.",
      foto: "", skills: ["Barista", "Nulis", "Edit Video"],
      sosmed: { instagram: "https://instagram.com/citra" }
    },
    {
      slug: "coming-soon-1", nama: "...", panggilan: "coming soon", jabatan: "mbuh",
      bio: "Yang selalu ingat siapa belum bayar kopi.",
      foto: "", skills: ["Barista", "Nulis", "Edit Video"],
      sosmed: { instagram: "https://instagram.com/citra" }
    },
    {
      slug: "coming-soon-2", nama: ".", panggilan: "coming soon", jabatan: "mbuh",
      bio: "Yang selalu ingat siapa belum bayar kopi.",
      foto: "", skills: ["Barista", "Nulis", "Edit Video"],
      sosmed: { instagram: "https://instagram.com/citra" }
    }
  ],
  gallery: [
    { src: "images/fotbar.jpg", caption: "idul fitri" },
    { src: "images/fotbar2.jpeg", caption: "lebih dekat" },
    { src: "images/di masjid.jpg", caption: "sebelum balpon" },
    { src: "images/about you.jpg", caption: "coming soon" },
    { src: "images/kenangan-4.jpg", caption: "coming soon" },
    { src: "images/kenangan-4.jpg", caption: "coming soon" }
  ]
};

const placeholder = "images/placeholder.svg";

// ============ LOADER ============
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  if (loader) {
    loader.style.opacity = "0";
    setTimeout(() => loader.remove(), 500);
  }
});

// ============ HERO ============
document.getElementById("hero-name").textContent = squad.name;
document.getElementById("hero-tagline").textContent = squad.tagline;
document.getElementById("nav-name").textContent = squad.name;
document.getElementById("footer-name").textContent = squad.name;
document.getElementById("year").textContent = new Date().getFullYear();

const heroBg = document.getElementById("hero-bg");
if (heroBg && squad.heroBg) {
  heroBg.style.backgroundImage = `url('${squad.heroBg}')`;
}

// ============ ABOUT ============
document.getElementById("about-desc").textContent = squad.about;
document.getElementById("biodata-code").textContent = JSON.stringify(squad.biodata, null, 2);

// ============ WHAT WE DO ============
document.getElementById("what-grid").innerHTML = squad.what.map((w, i) => `
  <div class="poster-card bg-cream p-6 flex flex-col justify-between">
    <div>
      <span class="font-poster text-4xl text-maroon/30">0${i + 1}</span>
      <h3 class="font-poster text-2xl uppercase text-ink mt-2">${w.title}</h3>
      <p class="text-sm text-ink/70 mt-3">${w.desc}</p>
    </div>
  </div>
`).join("");

// ============ ACHIEVEMENTS ============
document.getElementById("achievements-grid").innerHTML = squad.achievements.map((a) => `
  <div class="poster-card bg-ink text-cream p-6 text-center">
    <p class="font-poster text-5xl md:text-6xl text-cream">${a.value}</p>
    <p class="mt-3 text-xs uppercase tracking-widest text-cream/70">${a.label}</p>
  </div>
`).join("");

// ============ MEMBERS ============
document.getElementById("members-grid").innerHTML = squad.members.map((m) => `
  <button data-slug="${m.slug}" class="member-btn text-left group relative block w-full poster-card bg-cream overflow-hidden">
    <div class="relative w-full h-60 overflow-hidden bg-ink/10 border-b-2 border-ink">
      <img src="${m.foto}" alt="${m.nama}"
           class="w-full h-full object-cover group-hover:scale-105 transition duration-500"
           onerror="this.src='${placeholder}'" />
      <span class="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 bg-maroon text-cream">
        ${m.jabatan}
      </span>
    </div>
    <div class="p-5">
      <h3 class="font-poster text-2xl uppercase text-maroon leading-tight">${m.panggilan}</h3>
      <p class="text-xs text-ink/70 mt-2 line-clamp-2">${m.bio}</p>
      <div class="mt-4 flex flex-wrap gap-1.5">
        ${m.skills.slice(0, 3).map((s) => `
          <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 border border-ink text-ink">${s}</span>
        `).join("")}
      </div>
    </div>
  </button>
`).join("");

const countEl = document.getElementById("member-count");
if (countEl) countEl.textContent = `${String(squad.members.length).padStart(2, "0")} / Members`;

// ============ GALLERY ============
document.getElementById("gallery-track").innerHTML = squad.gallery.map((g, i) => `
  <div class="snap-start shrink-0 w-80 poster-card bg-cream flex flex-col overflow-hidden">
    <div class="relative w-full h-56 overflow-hidden bg-ink/10 border-b-2 border-ink">
      <img src="${g.src}" alt="${g.caption}"
           class="w-full h-full object-cover group-hover:scale-105 transition duration-500"
           onerror="this.src='${placeholder}'" />
      <span class="absolute top-3 left-3 font-poster text-xl bg-cream text-maroon px-2 leading-none py-1 border border-ink">
        0${i + 1}
      </span>
    </div>
    <div class="p-5 flex flex-col justify-between flex-1">
      <h3 class="font-poster text-2xl uppercase text-ink leading-none">${g.caption}</h3>
      <p class="text-[11px] uppercase tracking-widest text-ink/50 mt-3">Documentation · Hybin Series</p>
    </div>
  </div>
`).join("");

// ============ MODAL MEMBER ============
const modal = document.getElementById("modal");
const modalContent = document.getElementById("modal-content");
const modalClose = document.getElementById("modal-close");

function openModal(slug) {
  const m = squad.members.find((x) => x.slug === slug);
  if (!m) return;
  const sosmed = Object.entries(m.sosmed).map(([k, u]) => `
    <a href="${u}" target="_blank" rel="noopener" class="px-4 py-2 bg-ink text-cream text-xs font-bold uppercase tracking-widest hover:bg-maroon transition">${k}</a>
  `).join("");
  modalContent.innerHTML = `
    <div class="flex flex-col sm:flex-row items-center sm:items-start gap-6">
      <img src="${m.foto}" alt="${m.nama}" class="w-28 h-28 object-cover border-2 border-ink" onerror="this.src='${placeholder}'" />
      <div class="text-center sm:text-left">
        <h2 class="font-poster text-3xl uppercase text-maroon leading-tight">${m.nama}</h2>
        <p class="text-xs uppercase tracking-widest text-ink/60 mt-1">"${m.panggilan}" — ${m.jabatan}</p>
        <p class="mt-3 text-ink/80 text-sm">${m.bio}</p>
      </div>
    </div>
    <div class="mt-6">
      <h3 class="font-poster text-lg uppercase text-maroon mb-2">Skill</h3>
      <div class="flex flex-wrap gap-2">
        ${m.skills.map((s) => `<span class="px-2.5 py-1 border border-ink text-xs font-bold uppercase">${s}</span>`).join("")}
      </div>
    </div>
    <div class="mt-6">
      <h3 class="font-poster text-lg uppercase text-maroon mb-2">Sosmed</h3>
      <div class="flex gap-3 flex-wrap">${sosmed}</div>
    </div>
  `;
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function closeModal() {
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

document.querySelectorAll(".member-btn").forEach((btn) => {
  btn.addEventListener("click", () => openModal(btn.dataset.slug));
});
modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

// ============ SCROLL REVEAL ============
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// ============ NAVBAR INTERAKTIF ============
const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".nav-link");
const navIndicator = document.getElementById("nav-indicator");
const navToggle = document.getElementById("nav-toggle");
const mobileMenu = document.getElementById("mobile-menu");

// Navbar mengecil saat scroll
window.addEventListener("scroll", () => {
  if (window.scrollY > 40) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// Geser indikator
function moveIndicator(activeLink) {
  if (!navIndicator || !activeLink) {
    if (navIndicator) {
      navIndicator.style.width = "0px";
      navIndicator.style.left = "0px";
    }
    return;
  }
  const linkRect = activeLink.getBoundingClientRect();
  const parentRect = activeLink.parentElement.getBoundingClientRect();
  navIndicator.style.width = `${linkRect.width}px`;
  navIndicator.style.left = `${linkRect.left - parentRect.left}px`;
}

// Highlight section aktif
const sections = document.querySelectorAll("section[id]");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute("id");
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.dataset.section === id);
      });
      const activeLink = document.querySelector(`.nav-link[data-section="${id}"]`);
      moveIndicator(activeLink);
    }
  });
}, { rootMargin: "-40% 0px -55% 0px", threshold: 0 });

sections.forEach((sec) => sectionObserver.observe(sec));

window.addEventListener("resize", () => {
  const active = document.querySelector(".nav-link.active");
  moveIndicator(active);
});
window.addEventListener("load", () => {
  const active = document.querySelector(".nav-link.active");
  moveIndicator(active);
});

// Toggle mobile menu
if (navToggle && mobileMenu) {
  navToggle.addEventListener("click", () => {
    navToggle.classList.toggle("open");
    mobileMenu.classList.toggle("hidden");
  });

  document.querySelectorAll(".mobile-link").forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.classList.remove("open");
      mobileMenu.classList.add("hidden");
    });
  });
}