const menuButton=document.querySelector(".menu-toggle");
const nav=document.querySelector(".nav");
if(menuButton&&nav){menuButton.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));menuButton.textContent=open?"×":"☰"});nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");menuButton.setAttribute("aria-expanded","false");menuButton.textContent="☰"}));}
const pageNames={home:"PASTRY QUIN — Taste Royalty",order:"Order a Cake — PASTRY QUIN",contact:"Contact — PASTRY QUIN",classes:"Baking Classes — PASTRY QUIN",bake:"Bake at Home — PASTRY QUIN",cakes:"Our Cakes — PASTRY QUIN",story:"Our Founder — PASTRY QUIN",gallery:"Gallery — PASTRY QUIN",process:"How to Order — PASTRY QUIN"};
const params=new URLSearchParams(location.search);
const requestedPage=params.get("page");
const page=Object.hasOwn(pageNames, requestedPage) ? requestedPage : "home";
const sectionByPage={order:"order",contact:"order",classes:"classes",bake:"recipes",cakes:"collections",story:"founder-story",gallery:"gallery",process:"process"};
document.querySelectorAll("main>section").forEach(section=>{section.hidden=page==="home"?!["home","","founder-story"].includes(section.id):section.id!==sectionByPage[page]});
if(requestedPage && requestedPage!==page){history.replaceState(null,"",location.pathname+"?page=home");}
document.title=pageNames[page];
if(page==="contact")document.getElementById("enquiryTitle").textContent="Contact us";
const category=params.get("category");
const categorySelect=document.getElementById("category");
if(category&&categorySelect){categorySelect.value=category;}
document.querySelectorAll(".cake-card[data-category]").forEach(card=>card.addEventListener("click",event=>{event.preventDefault();location.href="?page=order&category="+encodeURIComponent(card.dataset.category)}));
const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
const dateInput=document.querySelector('input[name="date"]');
if(dateInput){const now=new Date();dateInput.min=new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().slice(0,10);}
const contactMethod=document.getElementById("contactMethod");
const emailField=document.getElementById("emailField");
const emailAddress=document.getElementById("emailAddress");
const contactMethodNote=document.getElementById("contactMethodNote");
function updateContactMethod(){if(!contactMethod)return;const useEmail=contactMethod.value==="email";emailField.hidden=!useEmail;emailAddress.required=useEmail;contactMethodNote.textContent=useEmail?"Your email app will open with your enquiry ready to send. No payment is taken here.":"WhatsApp will open with your enquiry ready to send to PASTRY QUIN. Review it and press Send.";}
if(contactMethod){contactMethod.addEventListener("change",updateContactMethod);updateContactMethod();}
const orderForm=document.getElementById("orderForm");
if(orderForm)orderForm.addEventListener("submit",event=>{event.preventDefault();const data=new FormData(event.currentTarget);const fields=["name","phone","email","category","date","servings","flavour","details"];const labels={name:"Name",phone:"Phone / WhatsApp",email:"Email",category:"Cake type",date:"Needed by",servings:"Approximate servings",flavour:"Preferred flavour",details:"Cake details"};const lines=["Hello PASTRY QUIN, I'd like to enquire about a cake.",...fields.filter(key=>key!=="email"||data.get(key)).map(key=>labels[key]+": "+(data.get(key)||"Not provided"))];const message=lines.join("\n");if(contactMethod.value==="whatsapp"){document.querySelector(".form-status").textContent="Opening WhatsApp with your enquiry ready to send.";location.href="https://wa.me/256787915191?text="+encodeURIComponent(message);}else{document.querySelector(".form-status").textContent="Opening your email app with the enquiry ready to send.";location.href="mailto:pastryquin@gmail.com?subject="+encodeURIComponent("Cake enquiry — PASTRY QUIN")+"&body="+encodeURIComponent(message);}});
const RATE_URL="https://open.er-api.com/v6/latest/USD";let usdToUgx=null;const rateLabel=document.getElementById("exchangeRate");const money=new Intl.NumberFormat("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
function renderUsdPrices(){if(!usdToUgx)return;document.querySelectorAll(".usd-equivalent[data-ugx]").forEach(node=>{node.textContent="≈ USD "+money.format(Number(node.dataset.ugx)/usdToUgx)});document.querySelectorAll("[data-class][data-class-ugx]").forEach(link=>{const amount=Number(link.dataset.classUgx);const usd=money.format(amount/usdToUgx);const message="Hello PASTRY QUIN, I’m interested in "+link.dataset.class+" (UGX "+amount.toLocaleString("en-US")+" / approximately USD "+usd+"). Please share registration details.";link.href="https://wa.me/256787915191?text="+encodeURIComponent(message);});}
async function updateExchangeRate(){if(!rateLabel)return;try{const response=await fetch(RATE_URL,{cache:"no-store"});if(!response.ok)throw new Error("Rate service unavailable");const data=await response.json();const rate=Number(data?.rates?.UGX);if(data?.result!=="success"||!Number.isFinite(rate)||rate<=0)throw new Error("Invalid rate");usdToUgx=rate;renderUsdPrices();const updated=data.time_last_update_utc?new Date(data.time_last_update_utc):new Date();rateLabel.textContent="Indicative rate: 1 USD = UGX "+money.format(rate)+" · Updated "+updated.toLocaleString();}catch(error){rateLabel.textContent="Live USD conversion is temporarily unavailable. UGX prices remain unchanged.";document.querySelectorAll(".usd-equivalent").forEach(node=>node.textContent="USD rate unavailable");}}
if(page==="classes")updateExchangeRate();

const gallerySlides = [
  {
    "src": "images/gallery/cake-display.webp",
    "alt": "Celebration cakes on pedestals surrounded by colourful flowers",
    "caption": "The Pastry Quin cake display"
  },
  {
    "src": "images/gallery/christmas-cakes.webp",
    "alt": "Parvin adding finishing touches to Christmas gift and tree cakes",
    "caption": "Christmas cakes"
  },
  {
    "src": "images/gallery/woodland-cakes.webp",
    "alt": "Parvin beside woodland cakes with bark textures and white flowers",
    "caption": "Woodland cakes"
  },
  {
    "src": "images/gallery/baking-class.webp",
    "alt": "Bakers working with sponge cakes in a Pastry Quin class",
    "caption": "Inside a baking class"
  },
  {
    "src": "images/gallery/suitcase-cake.webp",
    "alt": "Parvin beside a tiered cake with a suitcase base and woven basket topper",
    "caption": "The suitcase cake"
  },
  {
    "src": "images/gallery/pink-castle-cake.webp",
    "alt": "Parvin beside a pink castle cake perched on a cloud",
    "caption": "A castle in the clouds"
  },
  {
    "src": "images/gallery/lemon-cake.webp",
    "alt": "Parvin beside a tiered cake decorated with lemons",
    "caption": "The lemon cake"
  },
  {
    "src": "images/gallery/white-tiered-cake.webp",
    "alt": "Parvin beside a tall white cake with floral details",
    "caption": "The white tiered cake"
  }
];

const slideImage = document.getElementById("gallerySlideImage");
if (slideImage) {
 const slideshow = slideImage.closest(".gallery-slideshow");
 const slideCaption = document.getElementById("gallerySlideText");
 const slideCount = document.getElementById("gallerySlideCount");
 const playback = document.getElementById("galleryPlayback");
 const controls = playback.closest(".gallery-slide-controls");
 const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
 let activeSlide = 0;
 let inView = false;
 let paused = reducedMotion.matches;
 let timer;
 let transition;

 function showSlide(index) {
  activeSlide = (index + gallerySlides.length) % gallerySlides.length;
  const slide = gallerySlides[activeSlide];
  slideImage.src = slide.src;
  slideImage.alt = slide.alt;
  slideCaption.textContent = slide.caption;
  slideCount.textContent = String(activeSlide + 1).padStart(2, "0") + " / " +
   String(gallerySlides.length).padStart(2, "0");
  slideImage.classList.remove("is-changing");
  const nextImage = new Image();
  nextImage.src = gallerySlides[(activeSlide + 1) % gallerySlides.length].src;
 }

 function stopPlayback() {
  window.clearInterval(timer);
  window.clearTimeout(transition);
  slideImage.classList.remove("is-changing");
  slideshow.classList.remove("is-playing");
 }

 function updatePlayback() {
  stopPlayback();
  playback.textContent = paused ? "▶" : "❚❚";
  playback.setAttribute("aria-label", paused ? "Play slideshow" : "Pause slideshow");
  slideCaption.parentElement.setAttribute("aria-live", paused ? "polite" : "off");
  if (paused || !inView) return;
  slideshow.classList.add("is-playing");
  timer = window.setInterval(() => {
   if (reducedMotion.matches) {
    showSlide(activeSlide + 1);
    return;
   }
   slideImage.classList.add("is-changing");
   transition = window.setTimeout(() => showSlide(activeSlide + 1), 360);
  }, 5000);
 }

 controls.hidden = false;
 controls.querySelectorAll("[data-slide-step]").forEach(button => {
  button.addEventListener("click", () => {
   paused = true;
   updatePlayback();
   showSlide(activeSlide + Number(button.dataset.slideStep));
  });
 });
 playback.addEventListener("click", () => {
  paused = !paused;
  updatePlayback();
 });

 if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(([entry]) => {
   inView = entry.isIntersecting;
   showSlide(0);
   updatePlayback();
  });
  observer.observe(slideshow.querySelector(".gallery-slide-stage"));
 } else {
  inView = true;
  showSlide(0);
  updatePlayback();
 }
}
