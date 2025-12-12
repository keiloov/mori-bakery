const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => Array.from(el.querySelectorAll(s));

/* Mobile drawer */
const burger = $("[data-burger]");
const drawer = $("[data-drawer]");
if (burger && drawer){
  burger.addEventListener("click", () => {
    drawer.style.display = (drawer.style.display === "none" || !drawer.style.display) ? "block" : "none";
  });
}

/* Active nav */
const sections = $$("section[id]");
const navLinks = $$("[data-nav] a[href^='#']");
function setActive(){
  const y = window.scrollY + 130;
  let current = sections[0]?.id || "";
  for (const s of sections){
    if (s.offsetTop <= y) current = s.id;
  }
  navLinks.forEach(a => {
    const id = a.getAttribute("href").slice(1);
    a.classList.toggle("active", id === current);
  });
}
window.addEventListener("scroll", setActive);
window.addEventListener("load", setActive);

/* Reveal */
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if (e.isIntersecting) e.target.classList.add("in"); });
},{threshold: 0.12});
$$(".reveal").forEach(el=> io.observe(el));

/* Products */
const PRODUCTS = [
  { id: 1, name:"Sourdough Classic", cat:"Bread", price: 38000, tag:"Best Seller", img:"assets/img/sourdough.jpg",
    desc:"Roti sourdough fermentasi alami dengan crust renyah dan aroma gandum yang hangat." },
  { id: 2, name:"Butter Croissant", cat:"Pastry", price: 24000, tag:"Fresh Bake", img:"assets/img/buttercroissant.jpg",
    desc:"Croissant berlapis: buttery, renyah di luar, lembut di dalam." },
  { id: 3, name:"Milk Bun", cat:"Sweet", price: 14000, tag:"Favorit", img:"assets/img/milkbun.jpg",
    desc:"Roti manis lembut dengan rasa susu yang ringan, cocok untuk sarapan." },
  { id: 4, name:"Chocolate Babka", cat:"Cake", price: 45000, tag:"Limited", img:"assets/img/chocolatebabka.jpg",
    desc:"Babka cokelat dengan swirl tebal dan tekstur moist, pas untuk sharing." },
];

function rupiah(n){
  return new Intl.NumberFormat("id-ID",{style:"currency", currency:"IDR", maximumFractionDigits:0}).format(n);
}

/* Render featured */
const featuredEl = $("[data-featured]");
if (featuredEl){
  featuredEl.innerHTML = PRODUCTS.slice(0,4).map(p => `
    <article class="card reveal">
      <div class="thumb">
        <img src="${p.img}" alt="${p.name}">
        <span class="badge">${p.tag}</span>
      </div>
      <div class="body">
        <h3>${p.name}</h3>
        <div class="meta">
          <span>${p.cat}</span>
          <span class="price">${rupiah(p.price)}</span>
        </div>
        <div style="margin-top:10px; display:flex; gap:10px; flex-wrap:wrap;">
          <button class="btn" data-detail="${p.id}">Detail</button>
          <a class="btn primary" target="_blank"
             href="https://wa.me/62XXXXXXXXXX?text=${encodeURIComponent(`Halo Kei Bakery, saya mau pesan ${p.name} (${rupiah(p.price)}).`)}">
            Pesan via WA
          </a>
        </div>
      </div>
    </article>
  `).join("");
  $$(".reveal").forEach(el=> io.observe(el));
}

/* Modal */
const modal = $("[data-modal]");
const mImg = $("[data-mimg]");
const mTitle = $("[data-mtitle]");
const mDesc = $("[data-mdesc]");
const mMeta = $("[data-mmeta]");
const mClose = $("[data-mclose]");
const mOrder = $("[data-morder]");

function openModal(p){
  if (!modal) return;
  mImg.src = p.img; mImg.alt = p.name;
  mTitle.textContent = p.name;
  mDesc.textContent = p.desc;
  mMeta.textContent = `${p.cat} • ${rupiah(p.price)}`;
  if (mOrder){
    mOrder.href = "https://wa.me/62XXXXXXXXXX?text=" + encodeURIComponent(`Halo Kei Bakery, saya mau pesan ${p.name} (${rupiah(p.price)}).`);
  }
  modal.classList.add("show");
}
function closeModal(){ modal?.classList.remove("show"); }

document.addEventListener("click", (e)=>{
  const b = e.target.closest("[data-detail]");
  if (b){
    const id = Number(b.getAttribute("data-detail"));
    const p = PRODUCTS.find(x=> x.id === id);
    if (p) openModal(p);
  }
  if (e.target.matches("[data-modal]")) closeModal();
});
mClose?.addEventListener("click", closeModal);
document.addEventListener("keydown", (e)=>{ if (e.key==="Escape") closeModal(); });
