const menuButton=document.querySelector(".menu-toggle");
const nav=document.querySelector(".nav");
if(menuButton&&nav){menuButton.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));menuButton.textContent=open?"×":"☰"});nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");menuButton.setAttribute("aria-expanded","false");menuButton.textContent="☰"}));}
const pageNames={home:"PASTRY QUIN — Taste Royalty",about:"About Us — PASTRY QUIN",bridal:"Pastry Quin Bridal Circle — PASTRY QUIN",order:"Order a Cake — PASTRY QUIN",contact:"Contact — PASTRY QUIN",classes:"Baking Classes — PASTRY QUIN",bake:"From My Kitchen to Yours — PASTRY QUIN",cakes:"Our Cakes — PASTRY QUIN",story:"Our Founder — PASTRY QUIN",leadership:"Company Leadership — PASTRY QUIN",gallery:"Gallery — PASTRY QUIN",process:"How to Order — PASTRY QUIN",checkout:"Cookbook Checkout — PASTRY QUIN"};
const params=new URLSearchParams(location.search);
const page=params.get("page")||"home";
const sectionByPage={about:"about-us",bridal:"bridal-circle",order:"order",contact:"order",classes:"classes",bake:"recipes",cakes:"collections",story:"founder-story",leadership:"company-leadership",gallery:"gallery",process:"process",checkout:"cookbook-checkout"};
document.querySelectorAll("main>section").forEach(section=>{section.hidden=page==="home"?!["home","","about-us","founder-story","company-leadership"].includes(section.id):page==="about"?!["about-us","founder-story","company-leadership"].includes(section.id):section.id!==sectionByPage[page]});
if(!pageNames[page]){history.replaceState(null,"",location.pathname+"?page=home");}
document.title=pageNames[page]||pageNames.home;
if(page==="checkout"){const robotTag=document.createElement("meta");robotTag.name="robots";robotTag.content="noindex, nofollow";document.head.append(robotTag);}

document.querySelectorAll(".header .nav a").forEach(link=>{if(new URL(link.href,location.href).searchParams.get("page")===page)link.setAttribute("aria-current","page");});
const category=params.get("category");
const categorySelect=document.getElementById("category");
if(category&&categorySelect){categorySelect.value=category==="Small cakes"?"Other occasions":category;}
document.querySelectorAll(".cake-card[data-category]").forEach(card=>card.addEventListener("click",event=>{event.preventDefault();location.href="?page=order&category="+encodeURIComponent(card.dataset.category)}));
const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
const dateInput=document.querySelector('input[name="date"]');
if(dateInput){const now=new Date();dateInput.min=new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().slice(0,10);}
const orderForm=document.getElementById("orderForm");
if(orderForm)orderForm.addEventListener("submit",event=>{event.preventDefault();const data=new FormData(event.currentTarget);const fields=["name","phone","category","date","servings","flavour","details"];const labels={name:"Name",phone:"Phone / WhatsApp",category:"Cake type",date:"Needed by",servings:"Approximate servings",flavour:"Preferred flavour",details:"Cake details"};const lines=["Hello PASTRY QUIN, I’d like to enquire about a cake.",...fields.map(key=>labels[key]+": "+(data.get(key)||"Not provided"))];const message=lines.join("\n");document.querySelector(".form-status").textContent="Opening WhatsApp with your enquiry ready to send.";location.href="https://wa.me/256787915191?text="+encodeURIComponent(message);});
const RATE_URL="https://open.er-api.com/v6/latest/USD";
const rateLabel=document.getElementById("exchangeRate");
const decimalMoney=new Intl.NumberFormat("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
const wholeMoney=new Intl.NumberFormat("en-US",{maximumFractionDigits:0});
function renderCurrencyPrices(rate){
  document.querySelectorAll(".usd-equivalent[data-ugx]").forEach(node=>{node.textContent="≈ USD "+decimalMoney.format(Number(node.dataset.ugx)/rate);});
  document.querySelectorAll(".usd-equivalent[data-usd]").forEach(node=>{node.textContent=(node.dataset.from==="true"?"Approx. from UGX ":"≈ UGX ")+wholeMoney.format(Number(node.dataset.usd)*rate);});
  document.querySelectorAll("[data-class][data-class-ugx], [data-class][data-class-usd]").forEach(link=>{
    const isUsd=link.hasAttribute("data-class-usd"),amount=Number(isUsd?link.dataset.classUsd:link.dataset.classUgx);
    const price=isUsd?(link.dataset.from==="true"?"from ":"")+"USD "+wholeMoney.format(amount)+" / approximately UGX "+wholeMoney.format(amount*rate):"UGX "+wholeMoney.format(amount)+" / approximately USD "+decimalMoney.format(amount/rate);
    link.href="https://wa.me/256787915191?text="+encodeURIComponent("Hello PASTRY QUIN, I’m interested in "+link.dataset.class+" ("+price+"). Please share registration details.");
  });
}
async function updateExchangeRate(){
  if(!rateLabel||rateLabel.closest("[hidden]"))return;
  try{
    const response=await fetch(RATE_URL,{cache:"no-store"});
    if(!response.ok)throw new Error("Rate unavailable");
    const data=await response.json(),rate=Number(data?.rates?.UGX);
    if(data?.result!=="success"||!Number.isFinite(rate)||rate<=0)throw new Error("Invalid rate");
    renderCurrencyPrices(rate);
    rateLabel.textContent="Approximate conversions · 1 USD = UGX "+decimalMoney.format(rate);
    if(data.time_last_update_utc)rateLabel.title="Rate updated "+new Date(data.time_last_update_utc).toLocaleDateString();
  }catch(error){
    rateLabel.textContent="Live currency equivalents are temporarily unavailable. Listed fees remain valid.";
    document.querySelectorAll(".usd-equivalent").forEach(node=>{node.textContent="";node.hidden=true;});
  }
}
updateExchangeRate();

const gallerySlides = [
  {
    "src": "images/gallery/cake-display.webp",
    "alt": "Celebration cakes on pedestals surrounded by colourful flowers",
    "caption": "The Pastry Quin cake display"
  },
  {
    "src": "images/sculptural-cake.webp",
    "alt": "Sculptural ivory cake with woodland bark, moss and white flowers",
    "caption": "The woodland sculptural cake"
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
 const thumbnailRail = slideshow.querySelector(".gallery-thumbnails");
 const thumbnailButtons = [];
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
  thumbnailButtons.forEach((button,i)=>button.setAttribute("aria-current",String(i===activeSlide)));
  const selected=thumbnailButtons[activeSlide];
  if(selected&&thumbnailRail){const railRect=thumbnailRail.getBoundingClientRect(),itemRect=selected.getBoundingClientRect();if(itemRect.left<railRect.left||itemRect.right>railRect.right)thumbnailRail.scrollLeft+=itemRect.left-railRect.left-(railRect.width-itemRect.width)/2;}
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

 if(thumbnailRail){
  gallerySlides.forEach((slide,index)=>{
   const button=document.createElement("button"),img=document.createElement("img");
   button.type="button";button.setAttribute("aria-label","View "+slide.caption);button.setAttribute("aria-current",String(index===0));
   img.src=slide.src;img.alt="";img.loading="lazy";button.append(img);thumbnailRail.append(button);thumbnailButtons.push(button);
   button.addEventListener("click",()=>{paused=true;updatePlayback();showSlide(index);});
  });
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
   updatePlayback();
  });
  observer.observe(slideshow.querySelector(".gallery-slide-stage"));
 } else {
  inView = true;
  showSlide(0);
  updatePlayback();
 }
}

/* Non-live payment preview: select a method to reveal its disabled sample fields. */
const previewMethods=document.querySelectorAll('input[name="previewPayment"]');
const previewMobile=document.getElementById("previewMobileFields"),previewCard=document.getElementById("previewCardFields"),previewLabel=document.getElementById("previewMobileLabel");
if(previewMethods.length&&previewMobile&&previewCard&&previewLabel){
  function syncPreviewPayment(){
    const selected=document.querySelector('input[name="previewPayment"]:checked')?.value||"";
    previewMobile.hidden=selected!=="mtn"&&selected!=="airtel";previewCard.hidden=selected!=="card";
    previewLabel.textContent=selected==="airtel"?"Airtel Money number":"MTN mobile money number";
  }
  previewMethods.forEach(method=>method.addEventListener("change",syncPreviewPayment));
  syncPreviewPayment();
}


/* Bridal Circle: a personalised invitation, followed by a bride's own WhatsApp enquiry. */
(() => {
  const trigger = document.getElementById("bridalJoin");
  const dialog = document.getElementById("bridalInvitation");
  const form = document.getElementById("bridalInvitationForm");
  const entry = document.getElementById("bridalInvitationEntry");
  const welcome = document.getElementById("bridalInvitationWelcome");
  const nameField = document.getElementById("bridalFirstName");
  const welcomeName = document.getElementById("bridalWelcomeName");
  const welcomeTitle = document.getElementById("bridalWelcomeTitle");
  const whatsapp = document.getElementById("bridalWhatsApp");
  const close = dialog?.querySelector(".bridal-invitation-close");
  if (!trigger || !dialog || !form || !entry || !welcome || !nameField || !welcomeName || !welcomeTitle || !whatsapp || !close || typeof dialog.showModal !== "function") return;
  trigger.addEventListener("click", event => {
    event.preventDefault();
    entry.hidden = false;
    welcome.hidden = true;
    dialog.setAttribute("aria-labelledby", "bridalInvitationTitle");
    if (!dialog.open) dialog.showModal();
    document.getElementById("bridalInvitationTitle")?.focus({preventScroll:true});
  });
  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => trigger.focus());
  nameField.addEventListener("input", () => nameField.setCustomValidity(""));
  form.addEventListener("submit", event => {
    event.preventDefault();
    const firstName = nameField.value.trim();
    if (!firstName) {
      nameField.setCustomValidity("Please enter your first name.");
      nameField.reportValidity();
      return;
    }
    welcomeName.textContent = firstName;
    const message = [
      "Hello Pastry Quin, my name is " + firstName + ". I would love to be part of the Pastry Quin Bridal Circle.",
      "", ...[["Wedding date","weddingDate"],["Estimated cake budget (UGX)","budget"],["Wedding venue","venue"],["Estimated guest count","guests"]].map(([label,key]) => label + ": " + (new FormData(form).get(key) || "Not yet decided"))
    ].join("\n");
    whatsapp.href = "https://wa.me/256787915191?text=" + encodeURIComponent(message);
    entry.hidden = true;
    welcome.hidden = false;
    dialog.setAttribute("aria-labelledby", "bridalWelcomeTitle");
    nameField.blur();
    welcomeTitle.focus({preventScroll:true});
    dialog.scrollTop = 0;
  });
})();
