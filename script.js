// ============================================================
// Atlas de Imagenología — lógica del visor
// ============================================================

let activeFilter = "all";
let searchTerm = "";
let flatList = []; // flattened + filtered, used for lightbox nav
let currentLbIndex = 0;

function albumInfo(id){
  return ALBUMS.find(a => a.id === id);
}

function matchesSearch(slide, term){
  if(!term) return true;
  const hay = (slide.title + " " + slide.desc + " " + slide.tag + " " + albumInfo(slide.album).name)
    .toLowerCase();
  return hay.includes(term.toLowerCase());
}

function buildFilterRow(){
  const row = document.getElementById("filterRow");
  ALBUMS.forEach(a => {
    const btn = document.createElement("button");
    btn.className = "filter-btn";
    btn.dataset.filter = a.id;
    btn.textContent = a.short;
    btn.addEventListener("click", () => setFilter(a.id));
    row.appendChild(btn);
  });
  document.querySelector('.filter-btn[data-filter="all"]')
    .addEventListener("click", () => setFilter("all"));
}

function setFilter(id){
  activeFilter = id;
  document.querySelectorAll(".filter-btn").forEach(b=>{
    b.classList.toggle("active", b.dataset.filter === id);
  });
  render();
}

function render(){
  const gallery = document.getElementById("gallery");
  gallery.innerHTML = "";
  flatList = [];

  const groups = activeFilter === "all" ? ALBUMS : ALBUMS.filter(a => a.id === activeFilter);
  let anyResult = false;

  groups.forEach(album => {
    const slides = SLIDES.filter(s => s.album === album.id && matchesSearch(s, searchTerm));
    if(slides.length === 0) return;
    anyResult = true;

    const block = document.createElement("section");
    block.className = "album-block";

    const header = document.createElement("div");
    header.className = "album-header";
    header.innerHTML = `
      <span class="a-short">${album.short}</span>
      <h2>${album.name}</h2>
      <span class="a-count">${slides.length} lámina${slides.length !== 1 ? "s" : ""}</span>
    `;
    block.appendChild(header);

    const grid = document.createElement("div");
    grid.className = "card-grid";

    slides.forEach(slide => {
      const globalIndex = flatList.length;
      flatList.push(slide);

      const card = document.createElement("article");
      card.className = "card";
      card.innerHTML = `
        <div class="card-imgwrap">
          <img src="${slide.file}" alt="${slide.title}" loading="lazy">
          <span class="card-page-tag">${album.id.toUpperCase()} · P${String(slide.page).padStart(2,"0")}</span>
          <span class="card-topic-tag">${slide.tag}</span>
        </div>
        <div class="card-body">
          <h3>${slide.title}</h3>
          <p>${slide.desc}</p>
          <div class="card-footer">
            <span>Lámina ${slide.page}</span>
            <span class="expand">ver completo ↗</span>
          </div>
        </div>
      `;
      card.addEventListener("click", () => openLightbox(globalIndex));
      grid.appendChild(card);
    });

    block.appendChild(grid);
    gallery.appendChild(block);
  });

  document.getElementById("emptyState").hidden = anyResult;
}

// ---------------- LIGHTBOX ----------------
function openLightbox(index){
  currentLbIndex = index;
  updateLightbox();
  document.getElementById("lightbox").classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeLightbox(){
  document.getElementById("lightbox").classList.remove("open");
  document.body.style.overflow = "";
}
function updateLightbox(){
  const slide = flatList[currentLbIndex];
  if(!slide) return;
  const album = albumInfo(slide.album);
  document.getElementById("lbImg").src = slide.file;
  document.getElementById("lbImg").alt = slide.title;
  document.getElementById("lbAlbum").textContent = album.short;
  document.getElementById("lbPage").textContent = `Lámina ${slide.page}`;
  document.getElementById("lbTitle").textContent = slide.title;
  document.getElementById("lbDesc").textContent = slide.desc;
}
function lbStep(delta){
  if(flatList.length === 0) return;
  currentLbIndex = (currentLbIndex + delta + flatList.length) % flatList.length;
  updateLightbox();
}

// ---------------- CLOCK ----------------
function tickClock(){
  const el = document.getElementById("clock");
  if(!el) return;
  const now = new Date();
  const pad = n => String(n).padStart(2,"0");
  el.textContent = `${pad(now.getHours())} : ${pad(now.getMinutes())} : ${pad(now.getSeconds())}`;
}

// ---------------- INIT ----------------
document.addEventListener("DOMContentLoaded", () => {
  buildFilterRow();

  document.getElementById("statPages").textContent = String(SLIDES.length).padStart(2,"0");
  document.getElementById("statAlbums").textContent = String(ALBUMS.length).padStart(2,"0");
  const uniqueTags = new Set(SLIDES.map(s=>s.tag));
  document.getElementById("statTopics").textContent = String(uniqueTags.size).padStart(2,"0");

  document.getElementById("searchInput").addEventListener("input", (e) => {
    searchTerm = e.target.value.trim();
    render();
  });

  document.getElementById("lbClose").addEventListener("click", closeLightbox);
  document.getElementById("lbPrev").addEventListener("click", () => lbStep(-1));
  document.getElementById("lbNext").addEventListener("click", () => lbStep(1));
  document.getElementById("lightbox").addEventListener("click", (e) => {
    if(e.target.id === "lightbox") closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if(!document.getElementById("lightbox").classList.contains("open")) return;
    if(e.key === "Escape") closeLightbox();
    if(e.key === "ArrowLeft") lbStep(-1);
    if(e.key === "ArrowRight") lbStep(1);
  });

  render();
  tickClock();
  setInterval(tickClock, 1000);
});
